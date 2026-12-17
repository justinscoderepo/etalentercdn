function n(e,r,t){const u=Number(r);if(!(u>0))return null;if(e>=u)return"full";const l=Number(t)>0?Number(t):80;return e*100/u>=l?"limited":null}export{n as p};
