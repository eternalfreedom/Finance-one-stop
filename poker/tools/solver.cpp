// Heads-up postflop solver (flop -> river), Discounted CFR over full ranges, every turn and river card.
// DUMP=QcJc prints how often that button hand bets each turn card after a small flop bet is called.
// Usage: solver out.json nScen iters pot stack flop oopRange ipRange  (ranges = 169-class "AKs:1,..." lists)
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
typedef float F;
static const char* RS="23456789TJQKA"; static const char* SS="shdc";
#include "eval.h"
struct Hand{int a,b;}; 
vector<Hand> H[2]; vector<F> W[2]; int NH[2];
int flop[3];
struct River{ vector<unsigned short> ord[2]; vector<int> rk[2]; }; // sorted hand idx + rank value in that order
static River RV[52][52];
enum{DEC,CHANCE,FOLD,SHOW};
struct Node{ char type,pl,na; signed char t,r; bool lead; float c[2]; int ch[4]; float amt[4]; char act[4]; size_t off; vector<int> kids; int folder; float invest; };
vector<Node> N; size_t DATA=0; float POT0,STACK; F *REG,*STR;
int streetOf(const Node&n){return n.t<0?0:n.r<0?1:2;}
// configuration
vector<float> betSizes(int st,int pl,bool lead){
  if(pl==1){ if(st==0)return {0.33f,0.75f}; if(st==1)return {0.66f,1.25f}; return {0.66f,1.25f}; }
  if(st==0)return {}; if(st==1)return lead?vector<float>{0.66f}:vector<float>{}; return lead?vector<float>{0.66f}:vector<float>{};
}
int build(int st,int t,int r,float c0,float c1,int pl,int stage,float toCall,bool raised,bool lead);
int addNode(Node n){N.push_back(n);return N.size()-1;}
int nextStreet(int st,int t,int r,float c,bool lead){
  Node n;n.type=st==2?SHOW:CHANCE;n.pl=0;n.na=0;n.t=t;n.r=r;n.c[0]=n.c[1]=c;n.off=0;n.lead=lead;
  if(st==2)return addNode(n);
  int id=addNode(n);
  vector<int> k(52,-1);
  for(int x=0;x<52;x++){ if(x==flop[0]||x==flop[1]||x==flop[2]||x==t)continue;
    int nt=st==0?x:t,nr=st==0?-1:x;
    if(c>=STACK-1e-3){ // all-in: run out
      if(st==0){Node m=n;m.type=CHANCE;m.t=x;m.r=-1;int mid=addNode(m);vector<int>k2(52,-1);for(int y=0;y<52;y++){if(y==x||y==flop[0]||y==flop[1]||y==flop[2])continue;Node s=n;s.type=SHOW;s.t=x;s.r=y;k2[y]=addNode(s);}N[mid].kids=k2;k[x]=mid;}
      else{Node s=n;s.type=SHOW;s.t=t;s.r=x;k[x]=addNode(s);} }
    else k[x]=build(st+1,nt,nr,c,c,0,0,0,false,lead);
  }
  N[id].kids=k;return id;
}
// lead: may OOP lead this street (true if previous street was checked through)
int build(int st,int t,int r,float c0,float c1,int pl,int stage,float toCall,bool raised,bool lead){
  Node n;n.type=DEC;n.pl=pl;n.t=t;n.r=r;n.c[0]=c0;n.c[1]=c1;n.lead=lead;n.na=0;n.off=0;
  int id=addNode(n);float pot=POT0+c0+c1;float my=pl?c1:c0,op=pl?c0:c1;vector<tuple<char,float,int>> acts;
  if(toCall<=0){
    int k=pl==0?build(st,t,r,c0,c1,1,1,0,false,lead):nextStreet(st,t,r,c0,true);
    acts.push_back({'x',0,k});float left=STACK-my;
    for(float s:betSizes(st,pl,lead)){float b=roundf(pot*s*10)/10;bool ai=false;if(b>=left*0.6f){b=left;ai=true;}
      int kk=build(st,t,r,pl?c0:c0+b,pl?c1+b:c1,1-pl,2,b,false,lead);acts.push_back({'b',b,kk});if(ai)break;}
  }else{
    Node f;f.type=FOLD;f.t=t;f.r=r;f.c[0]=c0;f.c[1]=c1;f.pl=pl;f.folder=pl;f.na=0;f.off=0;acts.push_back({'f',0,addNode(f)});
    acts.push_back({'c',toCall,nextStreet(st,t,r,op,false)});
    if(!raised&&op<STACK-1e-3){float to=my+toCall+roundf((toCall*2.0f+ (st==0?toCall*0.5f:0))*10)/10; if(to>=STACK*0.55f)to=STACK;
      float add=to-my;int kk=build(st,t,r,pl?c0:to,pl?to:c1,1-pl,3,to-op,true,lead);acts.push_back({'r',add,kk});}
  }
  N[id].na=acts.size();for(size_t i=0;i<acts.size();i++){N[id].act[i]=get<0>(acts[i]);N[id].amt[i]=get<1>(acts[i]);N[id].ch[i]=get<2>(acts[i]);}
  N[id].off=DATA;DATA+=(size_t)N[id].na*NH[pl];return id;
}
struct Arena{vector<F> buf;size_t p=0;Arena():buf(60000000/sizeof(F)){}F*get(size_t n){F*x=&buf[p];p+=(n+15)&~15ul;return x;}};
static vector<Arena> AR;
int mode; // 0 CFR update, 1 avg-strategy EV (store action values in REG), 2 best response, 
int IT;
void showdown(const Node&n,int p,const F*ro,F*out){
  const River&V=RV[n.t][n.r];int q=1-p;const auto&op=V.ord[p],&oq=V.ord[q];const auto&rp=V.rk[p],&rq=V.rk[q];
  float win=POT0/1.0f+n.c[q],lose=-n.c[p],tie=POT0/2; // win = pot0 + opp invest (own invest returned)
  F cw[52]={0},ct[52]={0},ce[52]={0};F tot=0;
  for(size_t i=0;i<oq.size();i++){F r=ro[oq[i]];tot+=r;const Hand&h=H[q][oq[i]];ct[h.a]+=r;ct[h.b]+=r;}
  size_t j=0,np=op.size(),nq=oq.size();F sw=0;
  extern vector<int> SAME[2];
  size_t i=0;
  while(i<np){int v=rp[i];while(j<nq&&rq[j]<v){F r=ro[oq[j]];sw+=r;const Hand&h=H[q][oq[j]];cw[h.a]+=r;cw[h.b]+=r;j++;}
    size_t j2=j;F se=0;while(j2<nq&&rq[j2]==v){F r=ro[oq[j2]];se+=r;const Hand&h=H[q][oq[j2]];ce[h.a]+=r;ce[h.b]+=r;j2++;}
    while(i<np&&rp[i]==v){int k=op[i];const Hand&h=H[p][k];int s=SAME[p][k];F same=s>=0?ro[s]:0;
      F w=sw-cw[h.a]-cw[h.b];F e=se-ce[h.a]-ce[h.b]+same;F t=tot-ct[h.a]-ct[h.b]+same;F l=t-w-e;
      out[k]=w*win+l*lose+e*tie;i++;}
    for(size_t x=j;x<j2;x++){const Hand&h=H[q][oq[x]];ce[h.a]=ce[h.b]=0;}
  }
}
vector<int> SAME[2];
void foldv(const Node&n,int p,const F*ro,F*out){int q=1-p;F ct[52]={0},tot=0;for(int i=0;i<NH[q];i++){F r=ro[i];tot+=r;ct[H[q][i].a]+=r;ct[H[q][i].b]+=r;}
  F v=n.folder==p?-n.c[p]:POT0+n.c[q];for(int i=0;i<NH[p];i++){int s=SAME[p][i];out[i]=v*(tot-ct[H[p][i].a]-ct[H[p][i].b]+(s>=0?ro[s]:0));}}
void getStrat(const Node&n,F*s){int nh=NH[n.pl],na=n.na;F*src=(mode==0?REG:STR)+n.off;
  for(int h=0;h<nh;h++){F t=0;for(int a=0;a<na;a++){F x=src[a*nh+h];t+=x>0?x:0;}if(t>1e-12f){F inv=1/t;for(int a=0;a<na;a++){F x=src[a*nh+h];s[a*nh+h]=x>0?x*inv:0;}}else for(int a=0;a<na;a++)s[a*nh+h]=1.0f/na;}}
void walk(int id,int p,const F*rp,const F*ro,F*out){
  const Node&n=N[id];int q=1-p,np=NH[p],nq=NH[q];
  if(n.type==FOLD){foldv(n,p,ro,out);return;}
  if(n.type==SHOW){showdown(n,p,ro,out);return;}
  bool any=false;for(int i=0;i<nq;i++)if(ro[i]>1e-9f){any=true;break;}
  if(!any&&mode!=1){memset(out,0,np*sizeof(F));return;}
  if(n.type==CHANCE){
    bool turnDeal=n.t<0;int cnt=turnDeal?45:44;memset(out,0,np*sizeof(F));
    if(turnDeal){
      #pragma omp parallel
      {vector<F> loc(np,0);
      #pragma omp for schedule(dynamic,1)
      for(int x=0;x<52;x++){int k=n.kids[x];if(k<0)continue;Arena&A=AR[omp_get_thread_num()];size_t sv=A.p;F*o2=A.get(nq),*p2=A.get(np),*u=A.get(np);
        for(int i=0;i<nq;i++)o2[i]=(H[q][i].a==x||H[q][i].b==x)?0:ro[i];for(int i=0;i<np;i++)p2[i]=(H[p][i].a==x||H[p][i].b==x)?0:rp[i];memset(u,0,np*sizeof(F));
        walk(k,p,p2,o2,u);for(int i=0;i<np;i++)if(!(H[p][i].a==x||H[p][i].b==x))loc[i]+=u[i];A.p=sv;}
      #pragma omp critical
      for(int i=0;i<np;i++)out[i]+=loc[i];}
    }else{Arena&A=AR[omp_get_thread_num()];size_t sv=A.p;F*o2=A.get(nq),*p2=A.get(np),*u=A.get(np);
      for(int x=0;x<52;x++){int k=n.kids[x];if(k<0)continue;
        for(int i=0;i<nq;i++)o2[i]=(H[q][i].a==x||H[q][i].b==x)?0:ro[i];for(int i=0;i<np;i++)p2[i]=(H[p][i].a==x||H[p][i].b==x)?0:rp[i];memset(u,0,np*sizeof(F));
        walk(k,p,p2,o2,u);for(int i=0;i<np;i++)if(!(H[p][i].a==x||H[p][i].b==x))out[i]+=u[i];}
      A.p=sv;}
    F inv=1.0f/cnt;for(int i=0;i<np;i++)out[i]*=inv;return;
  }
  Arena&A=AR[omp_in_parallel()?omp_get_thread_num():0];size_t sv=A.p;int na=n.na,nh=NH[n.pl];F*s=A.get(na*nh);getStrat(n,s);
  if(n.pl==p){
    F*u=A.get(na*np);F*r2=A.get(np);
    for(int a=0;a<na;a++){for(int i=0;i<np;i++)r2[i]=rp[i]*s[a*np+i];walk(n.ch[a],p,r2,ro,u+a*np);}
    if(mode==2){for(int i=0;i<np;i++){F m=-1e30f;for(int a=0;a<na;a++)m=max(m,u[a*np+i]);out[i]=m;}}
    else{memset(out,0,np*sizeof(F));for(int a=0;a<na;a++)for(int i=0;i<np;i++)out[i]+=s[a*np+i]*u[a*np+i];
      if(mode==1){memcpy(REG+n.off,u,na*np*sizeof(F));}
      else{F pt=powf(IT,1.5f);F dp=pt/(pt+1),dn=0.5f,ds=powf((float)IT/(IT+1),2);F*R=REG+n.off,*S=STR+n.off;
        for(int a=0;a<na;a++)for(int i=0;i<np;i++){F&r=R[a*np+i];r=r+u[a*np+i]-out[i];r*=r>0?dp:dn;F&z=S[a*np+i];z=(z+rp[i]*s[a*np+i])*ds;}}}
  }else{
    F*u=A.get(np),*r2=A.get(nq);memset(out,0,np*sizeof(F));
    for(int a=0;a<na;a++){for(int i=0;i<nq;i++)r2[i]=ro[i]*s[a*nq+i];walk(n.ch[a],p,rp,r2,u);for(int i=0;i<np;i++)out[i]+=u[i];}
  }
  A.p=sv;
}
string cs(int c){string s;s+=RS[c>>2];s+=SS[c&3];return s;}
string cls(const Hand&h){int x=h.a>>2,y=h.b>>2;if(x<y)swap(x,y);string s;s+=RS[x];s+=RS[y];if(x!=y)s+=((h.a&3)==(h.b&3))?'s':'o';return s;}
string f2(double x,int d=2){char b[32];snprintf(b,32,"%.*f",d,x);string s=b;if(s.find('.')!=string::npos){while(s.back()=='0')s.pop_back();if(s.back()=='.')s.pop_back();}if(s=="-0")s="0";return s;}
// average strategy at node for all hands
void avg(const Node&n,vector<F>&s){int m=mode;mode=1;s.resize(n.na*NH[n.pl]);getStrat(n,s.data());mode=m;}
double compat(const vector<F>&ro,int q,const Hand&h){double t=0;for(int i=0;i<NH[q];i++){const Hand&g=H[q][i];if(g.a==h.a||g.a==h.b||g.b==h.a||g.b==h.b)continue;t+=ro[i];}return t;}
double equityVs(const Hand&h,const vector<F>&ro,int q,int t,int r){
  double w=0,tot=0;int dead[52]={0};for(int x:flop)dead[x]=1;dead[h.a]=dead[h.b]=1;if(t>=0)dead[t]=1;if(r>=0)dead[r]=1;
  int p=1-q;int me=-1;for(int i=0;i<NH[p];i++)if(H[p][i].a==h.a&&H[p][i].b==h.b)me=i;
  auto one=[&](int x,int y){const River&V=RV[x][y];int mv=-1;for(size_t i=0;i<V.ord[p].size();i++)if(V.ord[p][i]==me){mv=V.rk[p][i];break;}
    for(size_t j=0;j<V.ord[q].size();j++){int k=V.ord[q][j];F z=ro[k];if(z<=0)continue;const Hand&g=H[q][k];if(g.a==h.a||g.a==h.b||g.b==h.a||g.b==h.b)continue;tot+=z;w+=V.rk[q][j]<mv?z:V.rk[q][j]==mv?z/2:0;}};
  if(r>=0)one(t,r);else if(t>=0){for(int y=0;y<52;y++)if(!dead[y])one(t,y);}
  else for(int x=0;x<52;x++)if(!dead[x])for(int y=x+1;y<52;y++)if(!dead[y])one(x,y);
  return tot>0?w/tot:0.5;}
mt19937 rng(7);
struct Ctx{int hp;int hi,vi;int T,R;double tension;int decisions;};
// emit JSON for one dealt hand
string emit(int id,Ctx&c,vector<F> rh,vector<F> rv){
  const Node&n=N[id];int hp=c.hp,vp=1-hp;
  if(n.type==CHANCE){int x=n.t<0?c.T:c.R;for(int i=0;i<NH[hp];i++)if(H[hp][i].a==x||H[hp][i].b==x)rh[i]=0;for(int i=0;i<NH[vp];i++)if(H[vp][i].a==x||H[vp][i].b==x)rv[i]=0;return emit(n.kids[x],c,rh,rv);}
  if(n.type==SHOW)return "{\"t\":\"s\",\"p\":"+f2(POT0+n.c[0]+n.c[1],1)+"}";
  if(n.type==FOLD)return string("{\"t\":\"")+(n.folder==hp?"h":"v")+"\",\"p\":"+f2(POT0+n.c[0]+n.c[1],1)+"}";
  vector<F> s;avg(n,s);
  if(n.pl==vp){ // villain acts: sample from his exact strategy
    double u=rng()/(double)rng.max(),z=0;int a=0;for(a=0;a<n.na-1;a++){z+=s[a*NH[vp]+c.vi];if(u<z)break;}
    double tot=0,act=0;for(int i=0;i<NH[vp];i++){tot+=rv[i];act+=rv[i]*s[a*NH[vp]+i];}
    for(int i=0;i<NH[vp];i++)rv[i]*=s[a*NH[vp]+i];
    return string("{\"v\":\"")+n.act[a]+"\",\"m\":"+f2(n.amt[a],1)+",\"s\":"+f2(tot>0?act/tot:0)+",\"n\":"+emit(n.ch[a],c,rh,rv)+"}";
  }
  double den=compat(rv,vp,H[hp][c.hi]);string o="{\"a\":[";double best=-1e9,worst=1e9;string fr,ev,rg,kids;double tot=0;for(int i=0;i<NH[hp];i++)tot+=rh[i];
  for(int a=0;a<n.na;a++){string sep=a?",":"";o+=sep+"[\""+n.act[a]+"\","+f2(n.amt[a],1)+"]";double f=s[a*NH[hp]+c.hi];double e=den>0?REG[n.off+a*NH[hp]+c.hi]/den+n.c[hp]:0;best=max(best,e);worst=min(worst,e);
    double z=0;for(int i=0;i<NH[hp];i++)z+=rh[i]*s[a*NH[hp]+i];z=tot>0?z/tot:0;fr+=sep+f2(f);ev+=sep+f2(e);rg+=sep+f2(z);
    if(a)kids+=",";
    if(z<0.004)kids+="0";else{vector<F> r2=rh;for(int i=0;i<NH[hp];i++)r2[i]*=s[a*NH[hp]+i];kids+=emit(n.ch[a],c,r2,rv);}}
  double pot=POT0+n.c[0]+n.c[1];if(n.na>1){c.tension+=min(0.6,(best-worst)/pot);c.decisions++;}
  // villain range make-up now
  int bd[7],nb=0;for(int x:flop)bd[nb++]=x;if(n.t>=0)bd[nb++]=n.t;if(n.r>=0)bd[nb++]=n.r;double g[4]={0},gt=0;int bm=0,pr=0;for(int i=0;i<nb;i++){int b=1<<(bd[i]>>2);if(bm&b)pr=1;bm|=b;}int hiB=31-__builtin_clz(bm);
  int bcat=evalc(bd,nb)/371293;
  for(int i=0;i<NH[vp];i++){const Hand&h=H[vp][i];if(rv[i]<=0)continue;const Hand&m=H[hp][c.hi];if(h.a==m.a||h.a==m.b||h.b==m.a||h.b==m.b)continue;bd[nb]=h.a;bd[nb+1]=h.b;int v=evalc(bd,nb+2),k=v/371293;int ra=h.a>>2,rb=h.b>>2;int q;
    bool pocketOver=ra==rb&&ra>hiB,tp=(ra==hiB||rb==hiB);bool anyp=(bm>>ra&1)||(bm>>rb&1)||ra==rb;
    if(k<=bcat||!anyp&&k<4)q=3;else if(k>=3||(k==2&&!pr)||(k==2&&pr&&bcat==0))q=0;else q=(pocketOver||tp)?1:2;
    g[q]+=rv[i];gt+=rv[i];}
  o+="],\"f\":["+fr+"],\"e\":["+ev+"],\"r\":["+rg+"],\"q\":"+f2(equityVs(H[hp][c.hi],rv,vp,n.t,n.r))+",\"p\":"+f2(pot,1)+",\"g\":["+f2(gt?g[0]/gt:0)+","+f2(gt?g[1]/gt:0)+","+f2(gt?g[2]/gt:0)+","+f2(gt?g[3]/gt:0)+"],\"c\":["+kids+"]}";
  return o;
}
string gridAt(int id,const vector<F>&r){ // aggregate strategy by 169 class
  const Node&n=N[id];vector<F> s;avg(n,s);map<string,array<double,6>> m;double T[4]={0},TT=0;int nh=NH[n.pl];
  for(int i=0;i<nh;i++){auto&z=m[cls(H[n.pl][i])];z[5]+=r[i];TT+=r[i];for(int a=0;a<n.na;a++){z[a]+=r[i]*s[a*nh+i];T[a]+=r[i]*s[a*nh+i];}}
  string o="{\"a\":[";for(int a=0;a<n.na;a++)o+=string(a?",":"")+"[\""+n.act[a]+"\","+f2(n.amt[a],1)+"]";o+="],\"t\":[";for(int a=0;a<n.na;a++)o+=string(a?",":"")+f2(T[a]/TT,3);o+="],\"h\":{";bool first=true;
  for(auto&kv:m){if(kv.second[5]<=0)continue;o+=string(first?"":",")+"\""+kv.first+"\":[";first=false;for(int a=0;a<n.na;a++)o+=string(a?",":"")+to_string((int)lround(100*kv.second[a]/kv.second[5]));o+="]";}
  return o+"}}";}
int main(int c,char**v){
  int nS=atoi(v[2]),iters=atoi(v[3]);POT0=atof(v[4]);STACK=atof(v[5]);string fl=v[6];for(int i=0;i<3;i++)flop[i]=(int)(strchr(RS,fl[2*i])-RS)*4+(int)(strchr(SS,fl[2*i+1])-SS);
  for(int p=0;p<2;p++){map<string,float> m;stringstream ss(v[7+p]);string t;while(getline(ss,t,',')){size_t k=t.find(':');m[t.substr(0,k)]=atof(t.c_str()+k+1);}
    for(int a=1;a<52;a++)for(int b=0;b<a;b++){if(a==flop[0]||a==flop[1]||a==flop[2]||b==flop[0]||b==flop[1]||b==flop[2])continue;Hand h{a,b};auto it=m.find(cls(h));if(it!=m.end()&&it->second>0){H[p].push_back(h);W[p].push_back(it->second);}}NH[p]=H[p].size();}
  for(int p=0;p<2;p++){SAME[p].assign(NH[p],-1);for(int i=0;i<NH[p];i++)for(int j=0;j<NH[1-p];j++)if(H[p][i].a==H[1-p][j].a&&H[p][i].b==H[1-p][j].b)SAME[p][i]=j;}
  {int z[5]={0,1,2,3,4};evalc(z,5);}
  #pragma omp parallel for schedule(dynamic)
  for(int t=0;t<52;t++)for(int r=0;r<t;r++){if(t==flop[0]||t==flop[1]||t==flop[2]||r==flop[0]||r==flop[1]||r==flop[2])continue;River&V=RV[t][r];
    for(int p=0;p<2;p++){vector<pair<int,int>> l;for(int i=0;i<NH[p];i++){Hand h=H[p][i];if(h.a==t||h.a==r||h.b==t||h.b==r)continue;int k[7]={h.a,h.b,flop[0],flop[1],flop[2],t,r};l.push_back({evalc(k,7),i});}sort(l.begin(),l.end());for(auto&x:l){V.ord[p].push_back(x.second);V.rk[p].push_back(x.first);}}
    RV[r][t]=V;}
  int root=build(0,-1,-1,0,0,0,0,0,false,false);
  fprintf(stderr,"%s hands %d/%d nodes %zu mem %.2f GB\n",v[6],NH[0],NH[1],N.size(),DATA*8/1e9);
  REG=(F*)calloc(DATA,4);STR=(F*)calloc(DATA,4);AR.resize(omp_get_max_threads());
  double norm=0;for(int i=0;i<NH[0];i++)norm+=W[0][i]*compat(W[1],1,H[0][i]);
  double tgt=0.6;double expl=0;
  auto run=[&](int m,int p){mode=m;vector<F> out(NH[p]);walk(root,p,W[p].data(),W[1-p].data(),out.data());double s=0;for(int i=0;i<NH[p];i++)s+=out[i]*W[p][i];return s/norm;};
  for(IT=1;IT<=iters;IT++){run(0,0);run(0,1);if(IT%50==0){double b0=run(2,0),b1=run(2,1);expl=(b0+b1-POT0)/2/POT0*100;fprintf(stderr," it %d expl %.3f%% pot  (%.0fs)\n",IT,expl,omp_get_wtime());if(expl<tgt)break;}}
  double ev0=run(1,0),ev1=run(1,1);
  // NOTE run(1,p) stores p's action values in REG at p's nodes only, so both survive.
  FILE*o=fopen(v[1],"w");fprintf(o,"{\"flop\":\"%s\",\"pot\":%g,\"stack\":%g,\"expl\":%.2f,\"ev\":[%.2f,%.2f]",v[6],POT0,STACK,expl,ev0,ev1);
  // flop grids
  vector<F> r0=W[0],r1=W[1];int ipn=N[root].ch[0];fprintf(o,",\"cb\":%s",gridAt(ipn,r1).c_str());
  {const Node n=N[ipn];fprintf(o,",\"def\":[");for(int a=1;a<n.na;a++)fprintf(o,"%s%s",a>1?",":"",gridAt(n.ch[a],r0).c_str());fprintf(o,"]");
   // turn barrel frequency per card after the small bet is called
   vector<F> s;avg(n,s);int oop=n.ch[1];vector<F> so;avg(N[oop],so);int ch=N[oop].ch[1];if(N[ch].type==CHANCE){fprintf(o,",\"barrel\":{");bool first=true;
    for(int x=0;x<52;x++){int k=N[ch].kids[x];if(k<0||N[k].type!=DEC)continue;int ip=N[k].ch[0];vector<F> st;avg(N[ip],st);double T=0,B=0;for(int i=0;i<NH[1];i++){if(H[1][i].a==x||H[1][i].b==x)continue;double w=W[1][i]*s[NH[1]+i];T+=w;B+=w*(1-st[i]);}if(const char*dh=getenv("DUMP"))for(int i=0;i<NH[1];i++)if(cs(H[1][i].a)+cs(H[1][i].b)==dh||cs(H[1][i].b)+cs(H[1][i].a)==dh)fprintf(stderr,"%s on %s: turn bet %.2f\n",dh,cs(x).c_str(),(double)(1-st[i]));fprintf(o,"%s\"%s\":%d",first?"":",",cs(x).c_str(),(int)lround(100*B/T));first=false;}fprintf(o,"}");}}
  // dealt hands
  fprintf(o,",\"deals\":[");int made=0;vector<double> pr[2];for(int guard=0;made<nS&&guard<nS*60;guard++){Ctx x;x.hp=made%2;x.tension=0;x.decisions=0;
    auto pick=[&](int p){double t=0;for(F w:W[p])t+=w;double u=rng()/(double)rng.max()*t;for(int i=0;i<NH[p];i++){u-=W[p][i];if(u<=0)return i;}return NH[p]-1;};
    x.hi=pick(x.hp);x.vi=pick(1-x.hp);Hand a=H[x.hp][x.hi],b=H[1-x.hp][x.vi];if(a.a==b.a||a.a==b.b||a.b==b.a||a.b==b.b)continue;
    vector<int> d;for(int i=0;i<52;i++)if(i!=a.a&&i!=a.b&&i!=b.a&&i!=b.b&&i!=flop[0]&&i!=flop[1]&&i!=flop[2])d.push_back(i);x.T=d[rng()%d.size()];do x.R=d[rng()%d.size()];while(x.R==x.T);
    string j=emit(root,x,x.hp?r1:r0,x.hp?r0:r1);if(x.decisions<3||x.decisions>40||x.tension/x.decisions<0.12)continue;
    fprintf(o,"%s\n{\"hp\":%d,\"h\":\"%s%s\",\"v\":\"%s%s\",\"b\":\"%s%s\",\"n\":%s}",made?",":"",x.hp,cs(a.a).c_str(),cs(a.b).c_str(),cs(b.a).c_str(),cs(b.b).c_str(),cs(x.T).c_str(),cs(x.R).c_str(),j.c_str());made++;}
  fprintf(o,"]}\n");fclose(o);fprintf(stderr,"done %s ev %.2f/%.2f deals %d\n",v[6],ev0,ev1,made);
}
