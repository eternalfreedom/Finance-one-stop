// Chip-EV push/fold equilibrium (fictitious play), BB ante = 1bb, only the first caller considered.
#include <bits/stdc++.h>
#include "eval.h"
using namespace std;
static const char*RS="23456789TJQKA";
int main(int argc,char**argv){int MC=atoi(argv[1]);
 vector<string> nm;vector<vector<array<int,2>>> cb;
 for(int i=12;i>=0;i--)for(int j=12;j>=0;j--){string s;vector<array<int,2>> v;if(i==j){s={RS[i],RS[i]};for(int a=0;a<4;a++)for(int b=0;b<a;b++)v.push_back({i*4+a,i*4+b});}
  else if(i>j){s={RS[i],RS[j],'s'};for(int a=0;a<4;a++)v.push_back({i*4+a,j*4+a});}else{s={RS[j],RS[i],'o'};for(int a=0;a<4;a++)for(int b=0;b<4;b++)if(a!=b)v.push_back({j*4+a,i*4+b});}nm.push_back(s);cb.push_back(v);}
 static float E[169][169];static float K[169][169];
 mt19937 g(5);
 for(int x=0;x<169;x++)for(int y=x;y<169;y++){int c=0;vector<pair<int,int>> ok;for(int a=0;a<(int)cb[x].size();a++)for(int b=0;b<(int)cb[y].size();b++){auto&p=cb[x][a];auto&q=cb[y][b];if(p[0]!=q[0]&&p[0]!=q[1]&&p[1]!=q[0]&&p[1]!=q[1]){c++;ok.push_back({a,b});}}
  K[x][y]=c/(float)cb[x].size();K[y][x]=c/(float)cb[y].size();double w=0;
  for(int m=0;m<MC;m++){auto&o=ok[m%ok.size()];auto&p=cb[x][o.first];auto&q=cb[y][o.second];unsigned long long d=1ull<<p[0]|1ull<<p[1]|1ull<<q[0]|1ull<<q[1];int A[7]={p[0],p[1]},B[7]={q[0],q[1]};for(int k=2;k<7;){int z=g()%52;if(d>>z&1)continue;d|=1ull<<z;A[k]=B[k]=z;k++;}int va=evalc(A,7),vb=evalc(B,7);w+=va>vb?1:va==vb?.5:0;}
  E[x][y]=w/MC;E[y][x]=1-w/MC;}
 fprintf(stderr,"AA v KK %.3f AKs v QQ %.3f 22 v AKo %.3f\n",E[0][14],E[1][28],E[168][13]);
 FILE*o=fopen(argv[2],"w");fprintf(o,"{\"note\":\"chip EV, BB ante 1bb, first caller only\",\"charts\":{");bool first=true;
 struct P{const char*n;int behind;};P pos[]={{"UTG",5},{"HJ",4},{"CO",3},{"BTN",2},{"SB",1}};
 for(auto&ps:pos)for(int S:{5,6,8,10,12,15,20}){int k=ps.behind;vector<float> J(169,.5f);vector<vector<float>> C(k,vector<float>(169,.3f));bool sb=k==1;
  auto post=[&](int i){return i==k-1?1.0:(i==k-2?0.5:0.0);};
  const double POT=argc>3?1.5+atof(argv[3]):2.5;
  vector<double> gain(169);
  for(int it=1;it<=3000;it++){double lr=2.0/(it+1);
   vector<float> nj(169);
   for(int h=0;h<169;h++){double none=1,ev=0;for(int i=0;i<k;i++){double pc=0,eq=0,tot=0;for(int y=0;y<169;y++){tot+=K[h][y];double z=K[h][y]*C[i][y];pc+=z;eq+=z*E[h][y];}
      if(pc>0)eq/=pc;pc/=tot;double pot=2.0*S+POT-post(i)-(sb?0.5:0);ev+=none*pc*(eq*pot-(S-(sb?0.5:0)));none*=1-pc;}
     ev+=none*POT;gain[h]=ev;nj[h]=ev>0;}
   vector<vector<float>> nc(k,vector<float>(169));
   for(int i=0;i<k;i++)for(int y=0;y<169;y++){double w=0,e=0;for(int h=0;h<169;h++){double z=K[y][h]*J[h];w+=z;e+=z*E[y][h];}double pot=2.0*S+POT-post(i)-(sb?0.5:0);nc[i][y]=w>0&&e/w*pot-(S-post(i))>0;}
   for(int h=0;h<169;h++)J[h]+=lr*(nj[h]-J[h]);for(int i=0;i<k;i++)for(int y=0;y<169;y++)C[i][y]+=lr*(nc[i][y]-C[i][y]);}
  auto list=[&](vector<float>&v){string s;double c=0;for(int h=0;h<169;h++)if(v[h]>=.5){s+=(s.empty()?"":" ")+nm[h];}for(int h=0;h<169;h++)c+=v[h]*cb[h].size();char b[32];snprintf(b,32,"%.1f",c/13.26);return "\"pct\":"+string(b)+",\"h\":\""+s+"\"";};
  fprintf(o,"%s\n\"%s %d\":{%s,\"bb\":{%s}}",first?"":",",ps.n,S,list(J).c_str(),list(C[k-1]).c_str());first=false;
  double cj=0,cc=0;for(int h=0;h<169;h++){cj+=J[h]*cb[h].size();cc+=C[k-1][h]*cb[h].size();}fprintf(stderr,"%s %dbb jam %.1f%% BBcall %.1f%%\n",ps.n,S,cj/13.26,cc/13.26);}
 fprintf(o,"}}\n");
}
