// 7-card evaluator shared by the offline tools (same ordering as js/cards.js)
#pragma once
#include <cstring>
static int evalc(const int*c,int n){ // same ordering as js evaluate
  static signed char STR[8192];static bool init=false;
  if(!init){for(int m=0;m<8192;m++){STR[m]=-1;for(int h=12;h>=4;h--)if(((m>>(h-4))&31)==31){STR[m]=h;break;}if(STR[m]<0&&(m&0x100f)==0x100f)STR[m]=3;}init=true;}
  int sm[4]={0},sc[4]={0},m1=0,m2=0,m3=0,m4=0;
  for(int i=0;i<n;i++){int b=1<<(c[i]>>2),s=c[i]&3;sm[s]|=b;sc[s]++;if(m3&b)m4|=b;else if(m2&b)m3|=b;else if(m1&b)m2|=b;else m1|=b;}
  auto hi=[](int m){return 31-__builtin_clz(m);};
  auto top=[&](int m,int k){int v=0;for(int i=0;i<k;i++){if(m){int h=hi(m);v=v*13+h;m^=1<<h;}else v*=13;}return v;};
  const int C=371293;int fl=0;
  for(int s=0;s<4;s++)if(sc[s]>=5){fl=sm[s];if(STR[fl]>=0)return 8*C+STR[fl];}
  if(m4){int q=hi(m4);return 7*C+q*13+hi(m1&~(1<<q));}
  if(m3){int t=hi(m3),r=m2&~(1<<t);if(r)return 6*C+t*13+hi(r);}
  if(fl)return 5*C+top(fl,5);
  if(STR[m1]>=0)return 4*C+STR[m1];
  if(m3){int t=hi(m3);return 3*C+t*169+top(m1&~(1<<t),2);}
  if(m2){int a=hi(m2),r=m2&~(1<<a);if(r){int b=hi(r);return 2*C+a*169+b*13+hi(m1&~(1<<a)&~(1<<b));}return C+a*2197+top(m1&~(1<<a),3);}
  return top(m1,5);
}
