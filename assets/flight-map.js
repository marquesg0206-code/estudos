/* Voo de Foco • projeção Mercator, rotas esféricas e carta local.
   Natural Earth 1:50m land (domínio público), simplificado, polyline a 0,001°.
   https://www.naturalearthdata.com/ */
(()=>{
'use strict';
const rad=Math.PI/180,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const merc=([x,y])=>[x/360+.5,.5-Math.asinh(Math.tan(clamp(y,-85,85)*rad))/(2*Math.PI)];
const geo=([x,y])=>[(x-.5)*360,Math.atan(Math.sinh((.5-y)*2*Math.PI))/rad];
function point([a,b]){
 a*=rad;b*=rad;
 return [Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b)];
}
function arc(start,end){
 const a=point(start),b=point(end);
 const angle=Math.acos(clamp(a.reduce((s,v,i)=>s+v*b[i],0),-1,1));
 if(angle<1e-8)return ()=>start;
 return t=>{
   const [x,y,z]=a.map((v,i)=>v*Math.sin(angle*(1-t))+b[i]*Math.sin(angle*t));
   return [Math.atan2(y,x)/rad,Math.atan2(z,Math.hypot(x,y))/rad];
 };
}
function unpack(line){
 let i=0,x=0,y=0;const path=[];
 function next(){
   let n=0,t=0,c;
   do{c=line.charCodeAt(i++)-63;n|=(c&31)<<t;t+=5}while(c>=32);
   return n&1?~(n>>>1):n>>>1;
 }
 while(i<line.length)path.push(merc([(x+=next())/1000,(y+=next())/1000]));
 return path;
}
const land=[
"qdk@ynqBck@rIlz@rMlVzP}J}LbRwEkEyFrF{Een@wF",
"wqm@}kdAsRwBwJvM_uARyBbMa`@_KrHnQjtAhD~ScMlu@aEl@kPmIqFeFpF",
"mvl@}akAqk@lRgHvY}QnKvL@|ReVhWiB|WkUzVkCaa@oD",
"}hbAsodAp_@zQwE~Q|Tb@dj@~W|a@}HfG_M^cGec@cE{BaLsh@fAgz@gRxDfC",
"ggd@w}oBjObG{DfRrn@x\\uGcIfJyJ_AyP_XcPu`@I",
"qpWq}kBbUzRkKhJdSbEnAhVvJrA~K{X~Ua@dRk_@qg@uM_KdO{A{OaUmHoUlBRlP",
"ixSsrkB{I~PdKzOtf@}EbGcKC{H_p@}D",
"qcE{ulAyRvDhWxW|j@}Oip@}WZhJ",
"b}qBjccBoYjBdD~HyMtDY{HsPaAqJvNtv@vQ{@dI|`@aD_GtH~[|BlAmR}^_NhAcKmNyL",
"|mgAbrhBqo@pJ}_@~^zPnE`q@_`@teAuScx@rB",
"xaoCbtsAje@cF{TwxAy^fEqEpQ~A`PzRnFaU|T`TpX",
"zvtBjocBs~@cAvdAjl@`c@aEel@yPpTuBcTsCdSqPsPnE",
"vmpCv~~AlFtt@nIFhFyPwH{QvMxErE|Rf]yBgNqQ`ImGyVqDvFsFsR}X{TbAkCxV",
"rpmCvmvAtXKqGoYg]|HbL|O",
"puwBk{~AplAeGdyAkh@sdBjJc`AhYqF`HpExA",
"`jvBqvxA_NkAbKnPaS_BiPsL~OVeZcUaZlHiAdKxs@jVde@`@jI{GqAk[ox@os@yHbNdIb^be@hS",
"x{uCq`c@}w@`RuGzMbg@wB~TdOdb@cIvb@sXe\\uMge@`C",
"`d`Cy_c@g^~BOtGzTvOrkAg@kAq^k_AjB",
"ds{BiwyAunB|Aj^tL_BtKlSt@pL{D}FqB`IgE{CwDtMvHfUaBbs@e]qXcVzD|PiPbR",
"zrlCs`oA}d@uCtoAlXjs@\\s[qPgpAqMvMlI",
"|afCvzeBqVuDuLjFuSdW|Ju@rBzKoSxAeu@nm@caAd]aaA`HfQxM~_AhF|oI{YkEoIu}@uE_EzHkWvAna@eYHcMaTaOmHnUrNd@eWjTi^sA{YpOuO}G|y@}RdIyLwBkIem@cNrAuEdr@pAlN_LqSmOpN}JyZhCiZsSuS`J",
"xy~Cufl@a}BfP_a@|\\{c@pAq`Arb@wGuCaUfMzL|@aFbGsHsEoMdOofAtL}FfF`GnPss@~Bql@b]b{@vOlaDzAee@qa@zFwMjv@kFlVgQxMu`@hf@Nru@}PzNuNla@`BhHcKdE|Hhb@qEhM{I_VyE`G}Idw@a@bg@b\\p_@hBbGdMn\\lICsHbWpCab@qLdAaRwR}Pep@{QywAeK",
"_yQcznAyIzVbInM~CzcAt^qCpDdPzRhAlMmPcGqf@vG{C}BoVpPmUcAiOwT|B_h@mXgXlV",
"ooQirrAmCdi@xUpm@rVuK}CaFpOkMnBuYqNsNc^qEcB_RiFfL",
"ql]wsiAx\\pn@gKfXlJ|Ude@}EdNmNddBga@vKcMsQuUqIfHgWwHc^bLwnB}M",
"bpkCsoe@o}@_Ki}@bNsLhVu^t@nWrHuy@hLkS|UnSdSvc@aMplBlItXxf@xe@ad@|yA_@bVtK|b@}ToM{O}xAfMyXuGdZc^wEaV|l@qPab@{Kux@zK",
"x|_BhMglAfCpZhcAvKvFlGiExBtJ`PoDrQjP|j@CvNga@mJqGtLiKkHqf@{WyHue@`F",
"jaEehqBjEbKro@rUiGvGjP`Ny_CwFiQfMvq@~w@xk@lKwf@zE~i@`MtYeCkiAfC_z@p[mYbu@wfArc@rF~DaSxXlo@eF{U~@ib@hUiD|IjRzNsM`Eoo@kHqd@xKsDxPvHxTdXxRfZpCuG|Hb\\pE{|@lE`@hJpiAdYhdBkGcDvCpj@~DHrFd{@cFjXhDdPnWd_@qHvx@dUl^YsxAcfAw`A_@}j@o`@vt@|Tzy@eJ_HuDlQaDf_@dFrOeF\\aLi{@mS{MqOpFiVjc@xE{XeTq^eIsh@~AaAmIuRhFtRuKuL{e@~RLrYgZwa@iWv{B~JxGaM_^e_@dKiV_QaCnLuLvY~O_HmRjSrKbHxd@|InBeMg\\rEyNkY}j@~[bMb]}IeXcHbGcBuQsSpMcHiLoIdIqFqGiLe[?~NyJuCqIsSo@P_RwyBgCpBnF",
"t_MapjBs`A_IwX~WbI~IoQk@aFdIpKcB_ChPbm@zP{RfaAfZjc@sGbE`g@EfcAnY|T}BA`Jnv@jLt`@\\}N{Kx`@nDs_@aPjm@tC}YgS|ZgDqc@uAjGsHcP}Gat@iGzeAzEse@_`@aVyEpgA{Kr@oGwWmBhJuFgS{C~SuBsBmMnKeIk}A`@xCsEs]kQlf@oAeW_LkEaO_e@{EOxP{TuWuT~FpLhJ",
"lj]ij`Cez@qHn_@nPcYbD`G~NeZm@`DfLmt@nBtJfIuM|Pr\\jShTEdNpSrzF`~@n_BiHnQeG_DkFxMfCl[uKr_B~E`B}Na_@vAil@gTzc@`CmEqKmU}Ed_@xDpUkOnsAnB|KwFkdCsJ_GyFpm@m@qh@sNncD{Cue@YvM{Moq@r@fa@eEgR}@vNsGmTKhIiDcHoCe~@`PDcIl^}G_\\iBpf@qCgMkE}[Tu~@fXzErB_LpCbCpHtPb@_`@p[kSaVyT`CmNa`@{k@vSuEgRq`@wE_k@b[tHmYum@`KyW}Mwh@LnBuNgQwCck@jQ",
"jnrCtf~AxGaJsDe_@sIeBqMtd@~TvG",
"jarCn~aBpGxBUgOqRx@tJrI",
"bhpCrjfBemA~Y|eA_PrZySkSxI",
"lcgClgjBylApAtHfKsSdEuMfWdr@aKl@aL|QiCjI`GcJzIlM}@nb@qQ_EqOiJhA",
"duqChk~AtPbStNfAqHaF|D}Lw\\k@",
"ykmA_t]cOfFnY_Ab@iPoJ`K",
"nuqCzl|AhHsC}SqArJdF",
"lspC~{}AfUbAfSmd@gYaJgOjm@",
"ha}BvziB{l@Pzy@jE_L}E",
"tlmCrmgB{k@hSrh@~RuEkO|ZpFlEaOd`@mJsx@_C",
"n_bCbvjBfOtGrl@oClM_N_aAEiI~I",
"~siCfdjB{b@pAoFxKdfAaMyZi@",
"plbC`}kBbPiCyJmFiDvJ",
"|rpCxccBrl@vTmGsTed@C",
"|qqCnfaBrW|AsFuSe[bEdJrJ",
"lcqCzycB{P|SxHrRzHOxNc]sP}H",
"zljC`phB_V|Ca@lGrG|FrS}Gv\\jChOyNkLeI{d@fH",
"l_oCtuuAtOfKsNfi@tTrBl_@ii@q_@eOkEqNgQjG~@pF",
"pcpCvfxApVy@uVs]Bl_@",
"|tnCyxwArWv@i]oOtDvM",
"r|wBij{AyGp@tMr@eD}Ja`@iLj_@`U",
"tddCwquA`MjAaFcI_FvF",
"wwk@u{qBzVpGj]{Nad@}GiO~D[fI",
"o}dA{h~BhAxKrN{I}P}@",
"eku@qdeA|FeNg_@kO~G`VhNnG",
"oat@qgdApEiGoH{L|AdU",
"oks@ezhAmMjEr\\]eNmD",
"{}q@ssiArKq@eE}E`HwLsR`AbCdS",
"sqr@aykAqG|SbW_A_FwIxYCkb@aG",
"{tp@}amA`D|IlQwAFgHwV`@",
"dn^erTpFkBqIgD~ArG",
"lq`@ie_Ac^|EhS|DxI{K",
"z{^wlv@fShVlNySyo@wMbLfK",
"fxY}mw@~GrAwW_VZjMzM~D",
"hvZq_v@lQfCuf@yf@lCh]xOfD",
"pa]e~u@fA~SbVyCwFsOsPL",
"jwk@yu^_LbKpNCqA_K",
"rya@ysv@|D_UsKpFtElM",
"n`n@}m_@rMbGvCyFkRI",
"fxl@_i\\hO|AtA_V_R`S",
"}plApqNvEqA_R}PfKnS",
"oclA|`K\\lPtQqP}Fe[uJh[",
"qzlArqHfFr`@vCi_@_Ki@",
"_aP{iFcLbGbNfXhMqAiOy]",
"g_LqFvGlBfBaIuLaJt@tP",
"{kTsz`AvMa@m@kHaPbCvBhE",
"vrGqyhBhV~EoU{SYzL",
"`~HqhkBbM_AnAsJsJo@_DbN",
"bhJo`mBl`@bB{IiKhJ{CqLyCkTtH`@dH",
"`~JuflBqA`PdXmAsUsM",
"btJm_lBjE{CuTcMhN~Q",
"vpAsfuB_OzDlNhb@OcPhVcGaQcBhKaIoOwA",
"heGqcgBgH\\fSvIdKwNeV`C",
"`~DkhrBmQrC~c@}BqEyF_KbF",
"l}KgpxBbLxEgFnI|Z}Sy`@rB",
"lbKu~pBfUzOcGnCbh@|KcM{EnK}Cy@uL{Q`AbBaFu`@qKkAvG",
"`_KaioBQ|Je\\lDzRlJ|AyHll@aNeXaMiLbI",
"jaMetoBm@jHvSiCiRaD",
"bdMupnB`IsO_HPa@`O",
"k`f@}ztByOrD`_@bItBqI}QeD",
"cmh@qozBwKIpIzDpI{FkGhA",
"ah_@e}lB~Fg@UcOck@}m@xc@h_A",
"ywY}eiBpTpGtJsQkNuH{PvR",
"ioWkjjBzYfBuHkHePbE",
"aeUwejBiXhLrl@{Dm@oI{Q`B",
"{}S}|iB~EgEqSaRpLhX",
"gfOe_jBaE_Pp@|HsNNbSpE",
"uhSsurAo@`HhRoCyPqC",
"kkGcylApZyLiV|@gCzJ",
"iyAm_kAzL\\kWmJnInI",
"`bq@a|hAe\\D`OtFlXeJiKhB",
"s|[azvAfVsFiG{F}MnN",
"ggg@}}iAiHnRnXyEeOuK",
"}kg@aljAfGr@uGiOLtM",
"{ef@q_lA~Y{SoPM|CrEmMtM",
"tjyAyuuBdFpFnXoFqc@gIzBdI",
"nprCoycAbHb@sHqB_As]nA``@",
"rtvCqjn@`EjDaKr@VzWhK[hMe\\kTy@",
"ryuC_rq@`JqFwHeGOiX~OyP`ZsBsX@g\\hV~Hbf@",
"dsmCokh@rGhLf_@D{HmL_QhAaJ}H}@pF",
"||oCkkj@iUi_@Y`KbVfS",
"putC}wp@s_@rTtAv]jHqI_IyQxe@gRgGwB",
"ndqC{uk@|V}OwDmEpJ_Xw\\jo@",
"varCogn@dKxB{D}FzRmYeYp]",
"~yvCego@@fNvQ~IjWiT_Ks@_Dga@eY|]",
"bg`Dgci@zWdG~LoHcL@`@}TgPhBqHzR",
"xhxCqes@ub@jAjr@zJbNyJwJvEaReH",
"rxuB{h[zMt@hH{V{PzDiEhO",
"fdvBkxRzv@`CmXoKi@{SxIeFyl@sFzDbk@",
"pu{BuvThCdNf]{Dqa@iH",
"|wvBku^dKBeBmPsQtNrHr@",
"jhwBmg^pImBUiQgKfDjAnO",
"`tmCyxj@kQjE|XkBqF_B",
"fo{CxxDxGl@aBeNuRu@|LlN",
"pfdBrxA}P_p@gQyEj@`]xa@vX",
"rc`BwOdJdQjYcCcCyJm`@gA",
"x|aBfG`PdK~EiEgK_JyJbD",
"rnaBuGb@dHfJ{BuNq`@hBf[",
"tsmD|w@zJk@aSmKdGxL",
"dk~CiiMpNoFoAuGaLdO",
"ngqDq@o\\po@tSvOvU}HkV{QfRo`@nIq@iSm@",
"xbhDozaCy~l@?fd@dJegBeJyh@|Tlr@Jea@lM|PdEbj@{DeHtD~FpD{`@~Jnf@d@cNlJhP`Kz^a@bQgKkA~GjM~AsRvAr@dWfNzQdm@gNwCiMxPvP|s@mg@yz@qa@huA~RsI_LnXnCrx@{]`SpBcDfObh@yHwj@`ZlInElvA{Og`@pF{@~KaS`ElC`L}U}Cg[vKtLxDs^`PkGdO{BqJgYjPgPgIu^~HyHzDzN|Fk[fCp^|GsXrOw]?nF~EeWbLlHr@_B~XlHd@|_@m_@uFh^yWhTt]UmBdRvdAa]zJ~C`N{MrAdKviAoh@sIlRdo@{Q`Yj@co@d`@a\\zC_iBhv@pHtEsCvJjKzApsCyXt{@m]x|AsM_ImF`XlBhg@{Tee@gIxw@gHgFiIfSjCxz@_c@oJoJ|f@HtHpH`CmJla@}LzM`C_MxOv~@u@fBfG`cArHly@aGlXsQuKkUsf@{IdE}HiGaEu|AbMoV`W}DmIrZaQokCuJ`u@si@muAab@gN_Pqb@?xwa@?k|H?reB?",
"fewDozaC_oX?hpA?eoA?~g@p@n{Avd@veAsd@~b@bCoVu@e_@vNcUf\\ln@J~{@oU~cAxAm@dIkl@`NfrAvn@li@JdnBuc@|fBm@_|AdJkz@~YezB|M|cAzx@nk@|J|VsFiC`Hzw@wIsJnJnRk@uH|InMbIxaCcHzsAmUoGrPuvAxIfRpG}e@}Gou@|NeOtGW~Mzm@fO~w@]qYdMle@xApLlI_NfLhi@iKuQjHfi@`P{O|Ipd@zPfd@vu@xNtEeFbDxGvfApIlK{h@`UxAdYaLoZ_z@Tsm@zvAxUzW{hC{QkmBrX_sApp@yoBfYu[vNdHzO_R}K{fAy@{}AlN{I|NxKnb@uPtYlHdp@ij@jd@hM`LsUf@{u@p`@aHjPnXnOum@{Hgn@n_@hWmY{WsZgZvYwIqQtNkPk`@k]vg@gvAoEqTvk@{h@axBue@i~@ak@oLuUt@kr@zRac@ndBwx@cn@sj@bE_EiGoKqV`EnGsEgKaTpQcCiGsBfMqPaJgF|PaEqKqI|c@Suh@am@t^gP~Ec[qn@eQ_iBdSbFjCa[gGgk@fK_y@iUs~@vThDxPca@NsJnH~IxDcc@{@nL`J}YpPofArD}PhLq]oJcE`KrTnUyCtXh|@bBqx@vEuHdNlExScTlAvJbZvNmDbVdK_zA_HyR`IoHdO~FbSvi@hOef@kHqWaZiGxJ~IxHgRsO{CzXwE{L_t@kPoUwQoUnUpAkWeh@}MvRqH_QkE|BuHiZbD`VmHr@{MiXJ~GqGeUmY{R|B}C`EvT|Hi]gBqBdSsIcDcRjRdKhGc`@rJva@vGel@[bApKoMU_JzKlh@jT}y@_Hvh@t[oo@uG}_@bNPvQ~_@tF}b@fCnBxIeg@xMjArSheAqFmn@fPrKjEe_@|B~PbGwT\\_CpIhHdBidAdLdClGoLpIpYhYst@sNaSjG~WrUcc@cWmOdBqLlRcr@kA{a@xPxkAx`@jiAnLbSzMrNqBmQjIhMxLygBok@gl@{FzVcE{v@lAqPdVhWhJ_KzGoq@qQ{a@lQoIdOHpb@r_@bEec@jCrO`DeTvKlpAvl@z~AdIbaB~_AxeBlHz|@kKhkFrDxZrL|Yjg@zw@lH~uAj}@~rAaOulAjUtLjUrnA~y@py@xMno@xT~]n\\js@|KiTrJ|l@hT}fAiY{Wqc@u`Ay`@kbBc]miBirAsiCon@ebAwGuz@`I_UlMrQ`AgOdQx}@``@vh@oIpo@lImt@|EcN`Nyd@aJuQrFne@~e@o]nAtCxIwUng@cf@rCvG`HspAhVsp@wLeJfLuYbDgChGdJrCyYtCbmCpg@rQoAJtKjWiIhEzHpJ}BSnLjjA~q@fg@oQdCsSiSqY|L~BueB_s@qRrRsAcKil@gH`}AR{a@a]zR}EbHhR`dA|XbM{DeDiExXbSxi@qCsGhTzaAvZrWwFbDpNlP_DaBoM|[pc@pz@vLrg@xy@oLrK`ZfQgRjEmRn\\sYiC~MqOgGX_I`Xfk@|GvAiJf\\bMg@aO`NaBhG~XrvAzDjaAj`@a@e^uA~S`T`WgQ`GvEfe@]yKrt@v`As@wKdf@qTkEwQwTaKjWrKzE~Qi]tj@bEtJgHhI|v@rnApAkNwRwa@~Jc@NkW~JbDjLwHAgImNq@fSiDyI}GdIoBgKyIhE{EuU}RzJcBjU~ShHwA{G|GdGxBiInj@dPqIoSd[fh@kUnMhAuKa]vPv]s`Al^fMfLte@g]iq@dd@uAjL|JdD~QmMu\\f[n{@gPec@vHoJfPq]_@a\\jcAvXos@{Fba@nSkIBhGpXdG|IkLO|O_h@WZlPkMyO}DhF\\fK~WhQbu@yI}_@`OrOnPdQiI}DbGk_@fAa@bHnt@~MfF_G_AvKfa@tc@p@iMvB`Ovr@vJ`U~\\~@aIbBzO`h@hSN|Ghj@tH_IpDpEnG~LaIyEnMdY`TtT~m@cLhrAkl@vpAeCpc@jH{e@lDbJ~GyXgp@zxBvC|{@lUtd@`f@vDr@wIgKzApYmb@zToHfNu^cGiKdLlGu@sXhPtDpYif@sR}StMcHp@lOlJ_GaKa`A`vAakAtnAnYhUsZoCiInHnFrj@oMsSMhGmD~y@rHuKmMtPlMhl@vEoLyBxLcXvFlSbo@_Bti@pNr`@uKzKtD`DrG{M|EkZ}GzChImJlEmM{G}AbM|UpKak@~XvGrJvLfAdCiLvk@mTm@`XzUgIpNpIt`@{HuGy@bEkNpOPtVqP~UlPdx@{Lrg@jB\\}N`BdQju@`RsMgIvN?gAsKpP~AmGtSh{@tl@zVlH_M}Ghf@yCuLvN|l@pReDzHjUhH{GjIjHlTpScGuPxLcB|m@mQn[~_@neBzJhmB}Dl_@_[z`@zDdQs@kQdVw[ob@zpA_wAlvBzG[cm@lFcl@j`@e}Bw^e\\qAwBtJwVnCeOmIbIsOsj@{[cWqfB{tB_b@_kArF}BeEhJw@{Sc@eLrIO`Ynu@ntAmOjBrMlM{H~B~Tt~@tK}No@uRxR~\\oOhGfMpbBhc@jm@eQ|FQsJ}[pNyYcLup@hHka@i@eVaNg~@bAqk@lI_^bY~KeFrFlF}ShJkOCfHcHiP~FeLlN~NnIcMh]bRpd@`@|qAbDyQvMft@aJtLnLjTq_@p|@_|@jv@iQz]sQk@bFmJwTpRe]Z{{Aap@a\\xBaoAh\\g`A~eAhGcg@eg@}XsNqVgWgDgEen@pIzBw[_g@eXmSe_@`FrJjGeFbEcOwa@{r@p@gjBcfA}SdEyF`QjPdQz`@pJuU`x@l_@ps@y]~n@uV_FwJca@pZur@o@}YytAwa@gQzAVkKnV|AzDiOuPgQgVrj@gq@~AyY|OeOvh@iuBuGuWjVel@vJivAaZjb@gGevCsEt_AbLgM`NlBrM}J_HkM`YeN_KiTnTz@mJaJaDyp@j`@l[pn@fVDuRtJafA}KusA`v@}SrXfKly@cOw[_Z`Cen@~d@{Apg@gL_\\_bAjQkCmO_{AfB{QjEjE`[iRmYgz@hU_e@d]bAtIqEwDcIbHmBxU}IwP}I|b@sEsNmSpLs^nyB}N~Qk^rIsB`^nt@vy@~_@fRrj@doAti@nJwk@dAy`Aqg@yKnr@}PzNacAwPdSxx@sYgm@i^yYmNzFaFgGfE_T}SoXoj@v@i@uGexBpl@cGpUyNuNqQxS_GiBaFdRrLhL{DtEeMyKiBjK|K|KjGnf@{]{l@uFj@lDxRyq@cZwuBx`@u}AmBa|Alt@ipAtiAyhBzNog@bsB@dz@r^vmA||BxfCDmHrS|s@la@nm@dO`F~JyS`IjIoDhFhSpi@_LfmCbSbqAaBz_@`^fa@fGnqAfhAbgBxApn@bk@lRbP|OzBzUfx@f@fKcNjCrOdi@zE}LwDzJcEdo@~GeCtLzv@``@v^M|v@nZbeA~p@wBfGbPpNlKaHrCtI~NsCuSfMpOlN}A|S`GrDcK|x@jNduAbz@fp@lhAluBzdApt@n@yPmp@aU}EkUo\\}Xt@kPkGXc@qJx[dF`P{SyGpSzFfWvCyCdHxYb\\nPzLj^eCrPx_@r{@x}Ax~Axl@jOdo@yHr_@bG~{@k[bh@p@`e@kn@sCq`@}OmLvE}]{@l]xNpHtFla@uHb`@hGlEcNdWodAli@vKr`@uQxWmUvDRpb@fr@neAnf@zThvDxa@lkAaKoAtZaNdGxFJ}AxZzOfVwHz\\hHnLtkAxO|lAoYnKhCeD`pAkb@vS}RmA~FaJaZoEkIpIYxXbYpJh[_Vd]pHnBxDgk@bLhy@td@Zfk@zVxVQtTla@uA|m@fQdh@vp@{DjWql@db@ux@lH}CtXb[dO}XbFnfBd~@~Zn_AlTpFtX_UKlJzRdC{a@tHh_@~LfYjg@{HcA}Gpa@lXhAg^xDub@jf@|s@kEtVfOlhA~QpKb~@zQnEvu@uN|MsPm\\gFmHtNcBwNg[mK{B}Lt`A`S|OpSn^sLiSa]akAyH`jAiCrXr`@t_@yMgXcGiFuLz[jKvY}ArPq_@{[fFkHwHoY~Ca\\_L_MrN|GxH}JkEf@ia@bf@wNqb@pTjx@bNli@oUuO}BR_Utu@uKnP{VqXe@rD_KgGyEis@`c@qHyZfSzStLqLUyFwMr@ni@yRoQuLmVf@xUgLaAeJm[HbOeJ}HqXzP~\\bHiEs@gq@wSqF`\\U|Ea\\siAdHhSu]`MbPzPnAvYuOq_@}ExTaIiSmNvHuWjK`Ez]_Hk@iMva@tJ{EvMfPkM{o@aa@|GyPyw@wEqKuUgGtAdK`e@hV`IqY}BqMkTzEbn@yNuh@tGeYa\\kGwSrE|^kLoAoGil@w^_@{Hpd@uOwOq`@|CgR{RyPrDcVoL}HxGwNqUbGlDmXhSoCs^sX~L~JtX_J`QrOzVMjT_h@mQegAiO{IoJib@jQuk@mBi\\hKuj@wBqHcWi@_d@yaB_Xs]yLey@eT__@|C{a@eQeZ`O_~BqWc|@tKgl@ySga@u`@a_CdCaa@kOg`@rF_e@kJkbApKmRiOkXgNwsAbPm`E|{@uk@dKiWf~EstBzr@so@rZeo@oHw]`y@}pAdCyWxXmVpeA}eD`lAorBtfAok@j@kJqMcAaB{Kl[i{@qEgZaZm^go@m^qQqg@~E__@fDb]`DeKjP`Uji@k_@sK{NxGot@}Z{]yIfAnKyNgZu_@rAkf@giAiYoAqNhIqIoMaMoLtC\\mc@so@mUam@yiAtJf@ZiI~C`FdB}Q~EdAuMy^nN}q@yPeNvLyWgE}Wx`Ay{AoPiSyVxNbTwUvQQTlHnEaPpZaRl]qCfRrXhk@zV_[rk@ds@nPrLoi@vKdPvM_E~LaYnz@oJlKtNlXad@nJuAcJxQpRsCfG{h@xs@cYhGuSp_@mT{ThY|JtLfa@wQ`MkWuJmThNmOeI}JdwBmpBeDuGkNxDjHeXhS{A`LjMlh@_F{I`E|yByk@bw@qDnv@cc@dfB{{Ar[mMiVrOhh@mJuCcF~OoEbIzG{LfClwAh_@h_BcP|}@ob@jaCqh@|aAon@d~AyUj\\m^b_Aa]tl@ibAqXaKtNkMcPkRw@gVnZa^|G}f@lfAkmAzr@}c@{M~E]aGlZ{FrSe\\kM\\~l@m\\bNrB{GyN`YfErF_XiRwL|HqP|\\qIxJoV`ZsHnLmR}B_S|c@mE|u@ay@?yzD?jsHkNrWfCgQwNxHkPjx@yd@rx@w@|_@gQ`N}B}MqPfIsd@lj@hApOfa@`ShUmk@|xAsy@jKqQ?_jqAu~F?tc@?ilApd@d[iTfAyL{c@|CbE{Dzk@o@{iC?nxD?a_Y?r~@?cf@|V~MaS{aD{BpbE?wkC?",
"vt|Cu_fBtpA}Qmw@wHgXt[",
"hbwC}}zBoTxMpXnFdd@kRgh@}A",
"~c_Ds}yBbFzQjw@rZti@bBhLsOo`@}\\_uAaB",
"pjzCw{xBaPbMxWz`@fd@{IIeQ{MsMy\\iC",
"nzdDym~BeYiKexCzq@kV|YdLhKcaAsCob@~P`p@fTfrAiNpDwLhs@qL`rAds@nn@xJnVgc@~vApEiNeRoi@uMrFyYuQo{@iOsQyb@fAoGxIlG`F_SpN",
"n`zC_ndBfOsBiVyC`FlG",
"ndyCs{lB|MxVLmSpR`TzOfCwLaS|[pLia@if@xCnUoOgY_TzS",
"re{C}wlB|C_Dy\\eJzWdO",
"nr}B}dyBkXnCr`@x@gGiE",
"rgdCattBjGsCcMmNeS~E|X`L",
"`khCidyBdv@iSqo@vGsEpJ",
"`s}BkzvBld@wPcg@WoFhCdIdM",
"l_~BmzwBoJhFfWoGwKd@",
"dikBatcBvb@`LmMlQfy@`_ArDtWeg@k^c@|Ich@uAxf@vU{OeBpLrLmk@kA_AhFcFmGtFxYet@_[kBjKs]aFeTnF{AhJvc@`UgRm@`FnEgOdBnXjO{bAaNvEpMzl@zVoMHbMfM_KtGiW{TaYeF~Qpd@gWaO_GvL~Xfu@n_@rALu^`c@rOgS_b@jTgYnQn[[}G|VbIt[|\\p\\lAbGkH{eAog@hc@FbLfKla@kAgOqDQeMfx@zNt`BkItx@`E`DwQe~@wc@js@gAkSwJ~B~D{JfBoRk]yX~DvEqDmFqHpMyHkYmElGeLsv@{pAcUcS_h@uMmb@|@",
"zshB_d`BaFbD`RdC_KiH",
"t{lBknzAjFd@g@oPcEhO",
"~qwBeloBsEtGhVgGuOM",
"nafC_irB`K|CcBoJ}GpE",
"}hj@e|tBaNfClBpGvPoFcEiD",
"`oy@ozaC{bG?zdK?}fg@?jij@?xaBzm@ji@}JyMxQxm@hRfHaJrGrLzWaDdj@jPlNiFcl@cd@zu@cDiXvFfWjUvVsEyRrQdzBvHgd@lLdi@fQ|r@gBkFnMmR{Aq\\dZnd@bO|p@wCe{@jIgClXd^dLdTf[dp@eHy`@xMdPtMp_A`@ip@nHnI|XeLnQt\\vGiOdApWdx@lSdN|u@mCkk@vKsDrShKhGtf@aEqQjIpNvAr^wEyJ}ThW`Ozn@sJUsIee@gQ~e@vLrh@uI|DaI_PqZv}@bXffAzDfMiDo\\}Jne@MxEwLtYgBr[ie@ma@{Jtp@`DmCsMzn@_Ng@qNs^eShd@|LvfAoy@RoNmoA_LbMHcBoE`dAnLjIwEw\\gUga@iFqSIsTvM`FaOtW}BvZcZ}MdXd^rIcD{HfFv@vh@t`@~Soy@lP{IkyA}ZdzAtRng@iGyD}VzPmCmfCcs@roClm@~DePoLuMo_AoMp|AmFo_F?z~j@?avrA?",
"wbb@a{rB{f@BneB`i@vn@`@kk@~G~OtBkFvLlLbXaElRvF`Zd`@xs@doApDd^xQ}F`RnIdGnoA[oDaTl^}`@uSt@bHaJqKUu@kI|[_Qv{@wjA`@{LnJy@hEwe@}MyCna@kF|Mic@~Xfn@ze@oEgEzGd|Arr@txAxC~ImBqEwGbbAiUs@qWm]|GoOeGr\\aE}BqK}[oNrlA~ViCaX}{@{Nl]yAue@s]aMO|A~Ki\\mUts@jI|}@dk@wBa[e]eAdXeDhH_N}^cNf`@fBtEcXqmBoEiOxJAsGgb@oF`OsD_EkGlIzNfi@yEpLvHbaAr@|S{OyTuExYiSypBwBdeByH{e@_U{{@qDva@xBqLwKakA|BqFkApHkD{a@wB`tATis@uVa`@Ps_@hN`\\wR{\\gJdPyHmLkE_b@Lg@lGy`@kIgSrMem@kCdAgIkg@gJdK{DsPoElH{ApW~FiGvC~EtC~u@`On]aKm}@ok@uaAwW~StB_KyL}h@uKwT~CoX_Nb^tHnQcJmb@w`@oTkBpN_HcmAkKdx@dCdBoKgN}Omg@wDdRaFcVyDqkt@?nmAvj@piBvMtsFk]``Bc[t_A?{d@?wk@f\\mZpDlQ`FerArViDnJdVfVif@vz@muCdf@if@iLhFkQbo@oDpg@e`@{d@}NsvC|e@qs@oJbe@ed@e@oNufBy_@w_@yW?|^?}|@?lg_C?w~w@?x}a@?i{Hdo@a~@j\\ibAl_Auf@f[oc@~Pww@sCkk@jd@_eA~`@q\\pVuErU_`@~@m\\`zBojDta@{@wTc|AxMvPf_@d}Av{@gq@ri@{vAzKlTs`@raAqg@th@wX`mAelAzfC{c@p`@nP|HcK`s@ghAby@qBxYwSz\\jF|FgBxt@kPhpA}cAtm@w[t|@qOxgAm]vp@{CqTgTn[w{@rWor@n_A?ve[he@d~@`^xHxC~U|c@nQtEdb@~e@tkAlOvJlYvvAim@rz@bOz]qHz]pG~YaTvm@gDnq@oh@bU}LfR`Lzh@cJnpA~GtTgGByCb`BwImCa@fSfPpi@~n@jr@kBxGpn@p`@faBjd@xb@jYl`@po@ja@|Lrw@fr@tQ_FoBfo@eb@rhA_Brm@wGqPsCfGyAtk@xKds@wIr@fBbNb^pc@xeBbe@ta@|VrKnUeOnOsEoJbCrm@bUrtApNhYlz@hn@ftAnxBzbCfkB|lAxg@nq@z@nIbPtf@iA~IdK`mC}Hxn@tUtmArDx^dSjiAkY|CqPvNr@jAzMzE}HaDm\\jc@sv@s\\cSbFun@~t@apA~d@wxAhvAkdBjVyaAdGioA|S}r@lAqlB|fD}tGp@sfCqO{Rk`@w`C_fAcqAaI{aA~s@k|BoUqUg@yRva@mwAv`@}r@ap@eOle@lGhLaK|Bc]|Wmn@n_CcbCgTbDhZmJxc@caAuPdSkJyCxKoAeB{JrPu@rUek@eNbE}TcTsBmj@sZvQwKmHl[iExL_OiQq@d@y\\hLiDiYgp@yG_gAnW}k@oJmBdBuKnOjGpYsIbD{[bOiFjD`HDcMzRwIoAzU`~@R|KoI{CrKnMtFtH{SwD~TdM`AhBoGp@lGdQ~@MuFbKxGnc@ga@xFe^kJoG|TwBcO{CpT{@pi@ek@f|@{CsOuIxVpKp}BrNpU`Tbj@hBjlCd}@vlA_UeMa@hJ}LfH|Lfo@eJp]rCwb@JxlAf@wL|Cft@nF|dBfh@rk@}Mpu@a\\paDc~B`n@qQK}UdVcCjYee@uVoK~PhBp@sOgHkAnf@}g@AoW`m@_SlIm_@dDzCbLmPxFfItAcTlI|EtIsJfAsPgUeEfTa@lDeIkY}J~t@jJk@mHnXcFeDqJv`@wMkToGhSe@c@yp@aTtHs|@kKj~@dFjSoa@iHoGzIhAnVyf@~UcFiWmI_c@wq@uEgu@aW_z@J}{@xYqs@aLmHvGnAuMen@rh@st@|LhMoIe`Awb@mj@sb@{iA~JtFcD{Ie}@wu@aZeyA}v@wb@ef@uhAgvAwWosA{aAk`@ql@[eTzL{OcCek@{[ih@iEk]yl@oi@wcByk@_|@qpBmg@iFq@~Paf@pXalAKmYeKgGlP}x@bAg}@{b@iu@iIoUqSaz@kUorAaDciAmQe|@?q`@nNoiAkZqZlIo^wG{\\tKcnBg]{GxK{AmF_S~AoLr\\u`@mS_JpJ|f@te@mE~UyXxNgFrW|`Af_A_Nf]oXlAS|IuM_FiNpVibAjWu}@oBkuBv_@a`@h{@wcCb^cdAzf@{g@wFmYeW_GuWlL{e@eKaXg^qUm~@iU}yAzR]~PgJhFqbBjMsTb[wh@mDwu@lH}nC~f@uqAgf@}d@IaDwGqZ`HyUeDmNnKfNyGpFxJuSnKiHsK_UbMgpA_Fic@uXwgA_eDsSuQjLa_AaKsYbHoRaVa^dGoE~g@~S`j@cN`~@tf@fw@bHb`Bcp@hd@wAjKfd@hn@`F`\\mIzNmWrh@aE~JjIvb@kA{j@qTd|@fB_PuJd\\{]wHeCO{Nxy@sQkHwUqM`Rk\\gFxM{@|GgMsNaJvSiXqLcObp@dDgCu_@ya@sX{|@lCeHoJoD|Gg`Ag@tL_HiaAcM|l@cJcAuPubC`Fu`A{e@ebA_QqdByAgQzScn@zAaUnXiVoDecBjZi`AiJms@`HyfA}[yTca@nT_o@p_B}l@hgA}q@paC}t@qRuGxLcDcHmBwTtHaZqEdAwJaSiZ}a@qDhl@aa@{l@w@zBiH_s@mMtCaMhfBbKvm@pUn{@rDvq@j_@qOyIbBcIvVtNyIp]eZ`WydA{CjJpSnx@aA`WlQre@`D~a@zSt[kIoE_a@l`AcRigA}`@lCiHxdAVjg@kKaJgHh[wFkq@|CqLyGj`@s@xPub@cFdb@hT]}@_F|n@`M`c@xi@|c@`HeEtVpIf^z^hD}AqLfIPtAlWdNlPdDtp@vYpExKbLnAfZfXrPc^hYmLx]ut@fShEzL`zAdA~oAbw@eB_Ns`@oR|i@^pNqM~m@mHlRpGvRsDtW~L|Ro@oEpSw\\|Ole@kJuLvUp_@sQqKfTtl@w\\s@}JhQ|DhAt[_m@zt@xIrCMyH`N_BcHvOb^tIwi@zKgo@p_@Hz[j_@iUb\\xHi[jZlSrEhZ_LeZjcAtZsT`QzRvTqa@vJfQhRoT_EcRra@q^mPaRiYeGmcAbViMsLll@mOhz@jFzGkIfHxGzX_`@mTk@KkGbTh@|\\{R`[yk@j[aNgJ}|Afy@}g@`cBwb@mi@fIhr@y`@hx@_G~p@wg@yPgEr]uSzF{\\`RqLxMoAf[h^nTig@sOaHtH_HrsAhS~AvKqQbPdPhNgHd^_hAxg@{Z`v@e`@zZgf@jRg}@jApO~Vm_Cpt@s^bZhF~W|\\u[py@cJjXjk@ad@|UwB|Vza@jKlClWp]d\\tXwDqMgc@{RaHYkJh_@q`Ajm@qNpJyYrYhCqFcG`YeDlRoYfg@OvyAg`A~]kEu@aHxg@aZlSg|@zwAs\\pn@`a@lm@hJrfA~e@|_Cq_@rp@~WnLdUoOha@xH|FcErLxgA`h@r`A`MzR|M_JhElQtEtx@lcAsFp[mX~Qdl@rZjQda@yDtGlx@fNl\\be@|kCtBfq@jQj[zW~XcIlTa[mIiPdJbDf\\}Zr{@`PvgAs@oJ}WdCo~@iLl@`a@o@hAaLs[iYnT|SnToBup@cyBjCaz@hGeC}E_JzEgIgKqIxFUGeUxLzAsEyKfRcJqBiKo{A}c@yf@dL{jAuDwqAhMkx@mE{cBzIs^uL}Mg}@qIcGnIl@gIau@i`@d`@dNe\\hXkNgIu@bFsb@`g@wK`R{TpBmUkXNnn@_EuC}HlUuHh~AiK|UqL{TcGnNoF_T[z\\uBBaJc|AyQu`@~QgqAgF~\\m_Aid@FoFfQ_|@tDgc@mH~PwBsBeKgkAcWqU}s@sfBs[_q@Npo@uHqr@hCxOwFcJ[vMqK}CiFq[yV{Pof@un@oSgoAwIyV|H~G{DqHmPmYsAwVJ_KdOiG{IaIfLwFa]uc@d@cc@xQjq@eVlC}SjOcAoReNdP{NbCcf@f]kJ_A}}@w^|EoL}MgR`AuBkR`H_AbT|Rn^y@}TiU}q@}B_`@mXog@wHhI|I}C|RfMfNXrVeg@bJxIpKbZx@nGvTlPj@oFbD`ZvO_DdMpLbMob@zUpHrKofAxDzH`Vaa@`CmhAs_@k[nBmj@bOcM~Tqf@bIp@oJnf@oBbEoNwa@rKkfF}w@ai@lHdSwB_XlVub@_@g[oNgF}P_k@kJgZc_@n_@tf@cd@|AzHkiBsj@ky@sr@qHicA`n@}l@mP`Dk`@eMsb@pn@MdOsQwI_GpNkG{BeP}|BuZ_tC`MiI_ViPpDwq@eRc_AtAf[{Mvg@FrYoJbG{QrzBnOcAgL|JpKjYcB_DfGjPrC`jDf[aJ{KzPwJ`[hJsF_UxfAmLtCeViNaf@zT{WmD}P|MsTea@_YrEiImo@sExC_GaQcLuaAqW}z@on@sl@uBiDiHhFkGwD_T`i@_K|AwJj~AvFxj@}FdHnO~i@zJuAdHlKoBgI|JfZxR{VrThn@dd@xeCbj@hQjJkHfElc@l@yH~Odh@rG_OjMdO|UsDjJxOqA`ChHoFtu@ak@|Es_Arn@b~@d^"
].map(unpack);
const borders=[
"|ihBp`t@}R`ByOaGojArKsObMaWlB{w@jr@ku@~Gv[dn@gFlCcEaIaNbG",
"xsiAfgQq\\m]oq@|]cd@wHsS_Rcu@b@",
"tqjAd{MlVxMhc@c]dv@b@",
"r~bA|wM|NyH`ZvArBpKlVlJt]Yx`@v[tJgR~Jj@}GoYmJeCxMyMds@ha@de@qK",
"rdnA~lMnHdA_Iz\\zBtLpo@xc@",
"p{xAh`\\mEi_@fTe]wJwv@`IeJ",
"jk{Ali^lz@QoCw`@mn@PgFpDGd[",
"fpbBlbe@xIcM`tAic@dVk@iDcQrNgAb@eT",
"p{xAh`\\~OpAtLiK|@jSnTPsBtp@h\\fKnHl[_Rd]vVx\\cNzDO`_@pg@~V`_AmF|VdOnLuCjj@fJzk@lr@",
"|ovAznl@c@_Rif@cQ`BuEfYPfKiK",
"thyAz~WwCmQvH_Dl@mQeOqKfK_I_KiIl]{PcScXjBwHaa@yY",
"xjxApdSvJY",
"hraBtaXaSm[tC~`@qt@xR{Ucd@uL`PsBl[gD{KyYgDaa@lOoAaNqKjGijAe[",
"v_hApmUpXx@jZkf@yAcJkXsDGia@rN_UkBmL",
"h{}A`wq@``@PtVfMv[cLbd@Z~JxK`_@fFQdOlJzDpo@sNnzA_K",
"byzB_jC_k@nRdEfRoT|p@xFht@eObd@fK`Gcf@re@iOvBkDcl@oRgMeQrBgKlQyWgHu@g\\{Pw[ggA?",
"zdrBsuAqErgA",
"hcoCx{LyeAv\\enCbb@q|EdhB",
"riwB|bPyFdHxFjXcGxRpAhqAqbA`BiZ|G{DxM~JpUiPdg@za@n_AlTfN",
"xfjA|mKjBqFe[_WmXar@eb@kO",
"xfjA|mKqWrGmVoTgc@yFdTjf@uQ|GoYsB_DbLcL_KqFe]m[jI}}@X",
"nwpAnqg@oFvA}@dQsm@hI",
"xjxApdSaNhDqKzUe`@vCkNgMaS?_RgKaLyWtE_e@sUyF{r@nOgReOw[kBgF_PyMyAaG}L",
"rdnA~lMoFic@`UyRp\\mtBsIcQlVqv@_Jmb@",
"tqjAd{MiIiS~JcXqKy^",
"rxiB}{ChBbm@eVXwx@f^k@xR_R|LcEph@gWd[_Fz\\iP~O}TZ",
"h~qB_M[~b@_\\nj@_m@v`@mb@|LgTzUsNa@uEnMz~BvjGwQjh@",
"tbaBdfRnwK}Znq@{f@zB}_@~]yv@",
"nwpAnqg@QmXsG_IaUm@kXsk@YkSbQkQ_RyAbLy^gMgKeHdA|GiIgj@?",
"ppmAfbb@QH",
"riwB|bPm~Dc@sXewA",
"vrfB`eb@XF",
"~omApbb@o`@vT",
"hraBtaXrI_JhBqqAyE_h@sUws@",
"bd~AvmIefAoq@k_@ak@u]g}@zDuEgWkd@}B}SbEwCiRqc@",
"pvxAvcSgHit@lJo`@w^kmAmn@iPei@if@qUeCkL|Gaa@{IeC_Y|LgKfA{P_Ree@lJox@k]kp@{Pc@mVyWUgU",
"pxoAp_P{\\|GyKne@aPuCwGwN}r@sc@ko@`TeIyBaQf_@",
"~omApbb@?cLbXmViDw[qPcEPwOiWm[dVeQrcAkEt@_MrZ}VzPlCbu@q^fPoAnOnHrS{DuA_U~YmEhsB`~@aBwV",
"`qvAhwj@~b@`NlOu@pFpMlb@QzDkShNiK_Kyt@~]sBtLm]_FqPlJcLaBqNnLyInsAzHrEzOrFcN~HtEzCeRtjAgKp^lR",
"brbBjgf@v`@n[dTfo@b`@dm@vk@xb@",
"trbBrok@jaAaPnHpFdw@C",
"b||A`lp@fHyP|SxAwCqRnq@_DmCkSlVq\\`Gmn@bN_Kvq@|@tLmH",
"psfBheb@|w@qD}LcQQiW~b@fYxKaI~g@zInx@g^fg@dG`f@|a@|VyG",
"xoaCzeRqKlD",
"xbaBjfRcOcf@oj@mx@}EcZnIiUcGo^_q@og@wHyXyBwVr^qK",
"tb~AfnIaScKy]fF}WdP_Dvt@dGzd@fJdKcLfDu]bm@}_@aDZ`Z|SrDhNha@s_@~[tEhNaSpYcXdH",
"hpbBpbe@x@xc@",
"|vfBbfk@h^lU|e@j`A",
"`qvAhwj@s~@eT_n@E}o@{TfDoF}Lkf@iPuJ",
"nsiAlgQaNbI",
"ldiApqQwz@vZ_e@l`@",
"voaCzeR_ZaZa\\PiInH_a@gRcGbJoRc[ih@cBPsN{KmHnC{Dm[sZkk@b@qj@zm@kLtEqKwJuE`D",
"vrfB`eb@|H_e@uJe^oT{SW}Pir@{`@aOyd@aXiI_k@kdC",
"hpiDqjXmRqA_PyMh@w]uZ_@oLuOmQrKwf@k_@aNgZu\\nI}z@sWmTf@",
"j`aDaaOaEkc@kHmF~KgHJeXeWqD",
"nkbDujT|MfLro@gUjMdGdh@qOlH`G",
"pavC}|OrFdHoMxc@vJpQbSoC`Gj]",
"fijC__Vbg@lIzNf^hi@dh@tFpk@hPpc@g_@dCaGv[wLvLFh|@kNfD{MvTkoA_Eic@~F_k@vt@{hBmIcUvIfXru@zCxk@o_@biAt^`^if@rb@aRj}@",
"xerCnHuGln@lRtg@bcAl`AdjArWhe@ju@xJdi@hb@tXfYq^fXwExX~Ct@}UyP{MlF_Y",
"rxfCnkTfb@vIl[eFeC}}Afr@xc@dv@q@rVk`@nh@sBgLyYva@ae@~Xgw@oOmJ@kYwd@aQfEy`@}NwTqCc\\ofAqi@er@_KkGmHiw@|A",
"~waC`fjBpgBw@@qjC",
"r`eCtceB`lEcQzXmc@e@ym@rh@~B~TsUlDiaA}n@mZyRuf@fFq^c`@kt@yUwqAtEuc@gZ{JtEoV~[qKsSeYd[uVrMcgAcXwKpIekAk^wvBmd@uU~Q_|@Dmx@in@yg@l@es@ub@_|@Cox@dOmJx[{jBoe@i_A|Do{@kUyw@}g@sy@ak@{e@tQoWaLcS~@cgBccA{]mT}_ArFsN",
"tbqBhfaAyCkg@qL{LPi}@i_@gqB",
"`uiBtgq@fIdv@tw@zn@lp@`IddCqYo|@_~A|GsZj_AmWjkAcm@br@oHzqB_eB",
"jrpB`lf@mQva@bCxsA_aA~JoXgKei@|OuJtQcLhpAiVvAmVaIoUhJ?ja@vS~gA",
"zusB}iOpp@tc@lDxUkTdV|t@vTg@z[|OdPei@jn@",
"tlmBwuBxp@aBhSrO~n@tL|EfKt]cBle@i\\pSo{@_Iet@iPaUhMa\\nTmHcGmZpMkMn_@vA",
"xniBooCxb@gLn\\jEdXoDfE`QmIlKrDvK|`@cD",
"r{cBwbGbw@dfB~VvVz\\nCpGsP~LsAhR|OhZ{K",
"jbKwehBfn@{Kre@Z{Ko`@zKo`@",
"rs_@upYacAy@cMwMyR_@uWjN_g@gIsK`Q`Z~LbZa@xYgLjp@vV|w@i@",
"r|Oo_u@h@|mBblEgB_Az~Cpy@rDhNb_@{JfyAvsFKrLxS",
"v}Ogot@ajFhvC",
"twVqp[eNtiAmVpPmArj@",
"fwYsqW~FtZiDvS|f@zQ~Qe@vZn]",
"rnUuhWsBzUeYkGwZ|PwY~Cis@s]qKr@}m@bx@fNlc@iLcEyFfFhBrQaR~P",
"|iUcgLgQee@ix@a~@",
"lnOk_NkBjo@rLvZq_Apn@zGzrA",
"imOcdgAtK`_@{Hpz@tMpr@pe@za@qD`n@ar@fd@QbNqe@dXsYdoB",
"amUav_ApB~n@r{A`}@uEzXlDlYn]lM",
"uiGeld@E|nCda@vh@hDne@vkCfNbVfU`g@lA",
"mVad\\|Ch]kGl[eb@xg@}@f]agAdMl@xi@",
"nqDcwHyAuW`Zyt@gOseAkYos@pO{wA",
"gaAqqJr]q|@|Cc^yLgw@tNyUxDs}AbYg_@sCoR",
"gw@inT~Fz_@yg@jg@kAr]qKzKxApnCkNbj@",
"seCgiV_TiQmUEsn@~b@",
"u`FwwUkCyv@{PeXyG}b@gOoLebAmFs}@hVmVrV}^`@s\\kNsjAh_@{^o@{c@sYsc@z@aQwG_qAzT{o@}a@uMnA",
"e_\\}sk@kNb`BkVhO_@zR_YjTpL|YbWx}BfBhpAvnA|y@~YhqAaYbVDfg@cg@l@fEl\\",
"{pm@wfe@aB`wFzt@kC`l@rsA_LrMpSdRcFzXnU~o@}TsBcLbWUhc@}UjQVdN",
"}y\\{nMj^h~@~MjJtBj|Aq\\t_@k[tu@s[`SkHrm@",
"w_UilCQdjA~nB~A",
"gpXulCpCfZoPh_@om@cDqNlK`ZjgAq\\~c@yEvo@zFph@dRp\\bv@sAl`@a]|CvZdi@rFlTvNqVhh@pn@na@",
"yg^wlCw_@cy@gd@c`@oqA~L",
"oum@|iTsEjRbFh]_Jh\\hHlViDpTbaCYzAzeE}qAdyA",
"tsPqxpAeo@}WuNp]_sAwDoPh^z[|OXvo@bIbHpAp\\~YbDaXnd@fP`h@qTpQv^lg@eDtS",
"syDq}qAlgAbGheAi[vUnL`rBk[zWiW",
"ckRmkjB~f@nHfn@gG",
"saKor_Bo\\jOayAnJp^xi@|Fnk@",
"oqZy~gBqMx^lPtOwUfUmNl`@zCpTsXzf@",
"svQiy{AbFjYe{@`L",
"ukS{qzA{d@|GgF}Jw|@yI_MtTixAdO",
"yke@shiB{~DbEa_@tE_NfRwAtZiPvVJ|Wld@vK{r@jnBtEnP~]fFxw@~r@cOb[~gAuZ~k@xGn\\kE|c@jLn^eUtXnGh_@qa@nm@wBzDqRzi@_FjHbO|`@}K}BePvm@mDr\\cS",
"qnLsmgBuJbTpNfx@zNnVnd@?oIn`A",
"y_KgfbBbFfi@",
"uxJ_|`BoKbMpBjZ",
"iyc@ot_BrQ@~V|LvP~U`p@lDzGvL",
"_c`@i|}Ag@p\\",
"kcj@kq}Aua@~OkCvOde@bLjbAvsAbq@xJ~e@yAffAxXrr@aKpaAoa@dKaTnIU",
"c`c@_~qA{EsIhv@uVhwB{nBaL}XmUjMqL_Le\\k@}_BnHg[zL",
"{`k@{z~An\\nh@jLjE|aA_RlSxBtMtMjzAjN~CpKns@tFxu@{U",
"ij_@oyyAvp@rO`EfXvTjEGnPxl@mJlJpIpj@cA",
"oyk@svoAdU~Kz`@g@xVtLzg@nD",
"w`h@uwnAf@lOhS`HvBhS`\\h]",
"ugVzyHck@od@mVlT",
"ybd@wrvAuUErNnZc]`WbHj\\tMvA",
"epd@g_tAaeA`f@bDjD",
"n|nFou~Aaau@?E_WcTIcJha@mRpImjBxLs{@jRsq@cGi`BrN}v@uP{yEtvAaElOuMbExBdE}[oCuNtWiYrFtFbJc`Ah\\yX`nBj|@d|AsDlNgTzHmiFiiApMsd@g[}HwuBG_SiWaeBk|@cqEOgEmNqm@yKeUm[aRso@un@en@wSlO}h@sIwZ`Q@dtA{g@hb@",
"r|Oo_u@nH?m@l`@re@`AbSdM~q@cGrs@vEhSto@pRpCj\\xmAzuAlbArShuArX`[nFnUvkC~C",
"cqf@yrrA}MoCsGwSeJmBa{@xc@jKjZ",
"v`kCyfb@g@_P`OwQgNoITay@",
"j|fCvia@vO`_@d_@|N",
"rfC_ucAqV~f@iX~fBmOfLlJhW",
"vpAm_~@xpApIf[`Vbc@nDtAfm@bhAvWzVh^ppBhY|cBbm@O`iA",
"trnBitJ~Hdw@|d@hOkBvMpJf_@uZjl@",
"jkhByfJp_@vt@}Cvi@qW`d@|IzY",
"booBmoEaSBeGfb@ee@hu@",
"jyhBkfElTzu@",
"|ruBadIkGtPzUzVzqB``@~PvM~~AqVtJvD_[dOpAzh@uGjf@}s@jDkBbLrk@xPfFlYfgAzW`KbRro@`Cja@a`@",
"agk@ukuAlJ{IoMqIlNyFrR`Mlc@eQzCwXbe@uM~E}Rz`@oW",
"w`h@uwnA|XeNzGyY}FgT",
"qci@ioqA|q@`KxAxK|FO",
"{eg@}vpAdCuUf[eV",
"mef@ydrAxOpD~BwJbZv]gCzR",
"itj@}sqAvo@rC",
"cqf@yrrAtJ~L",
"epd@g_tA`_@fSbHja@",
"ybd@wrvAaWqV~a@_i@",
"qi\\eybBzZpEnOeFd`Cdt@qP|k@ebAzh@",
"wpYym~A`Ux[lU|F{Gtg@xDrInRwK~\\}@tk@dJbv@sAzGnOr^kPzQlB",
"svQiy{A|aAcRzKpLbt@M",
"_c`@i|}Ax[yJh\\fBpo@aR~TtCbb@pXlm@cS",
"gd`@w~|AvCpXdb@BaKpLvSfg@",
"ss^gozAzJnItu@p@p^dMrr@yC",
"{}YyyyAvEv]_NrY",
"ukS{qzA~CrXnZpIfm@yFpLdXv\\~@xI}H`b@dTb]~AzYkL",
"uqMi_|AdPtIl[wD_AzNvl@bb@Zh[y\\yHoTlZ",
"wjLmyxArArPmQnVtT~QcOjo@{`@|FdFbZ",
"uxJ_|`BhOjAvE`b@",
"saJqv_Btu@o[`_@xCtgAou@`\\a@~G_U",
"y_KgfbB|hA}h@|x@~Kvl@}C",
"trH}wo@t~Ab@i{@nzO{ItF|Lvj@vyF\\jH|LdWcCfb@hKrj@kPxRl@nIxc@`TjJ",
"twVqp[`nA{wAhfA}a@|a@Tn]rL`^mDjT`S",
"soQgez@sVfsA~I~q@_A~dBxWbY_d@pl@iAvYgUza@e\\oJkp@`\\mZbf@",
"_mV_zl@duEbvB|sDxyBdwAzZ",
"uiGeld@hdAbETyf@zbA_[zMi\\rdLwoG",
"e_\\}sk@dk@fVdb@ka@xaB}Y",
"{pm@wfe@pqNknFb~@da@",
"_tk@kwTpf@rIt^hXdl@dcAxy@|[~lAz@eE~Tbz@fm@tmA|V|XkNpJ`Otr@tC",
"}y\\{nMyH}On[}cAfZsIzc@mc@qLo\\apAlA~`@yw@|@_rAxW_g@",
"_i[ubXrPpB`AzR",
"iuZgkWwW|WbI`_@rs@ho@dr@`aCl`@vXp\\xqA|i@`Tbb@uXtV^dd@rc@bQPxl@ngB",
"rnUuhWbj@m@lQjG`jA{N",
"ztN}|RlKzC`DdT{\\zjAd\\fOc@hf@zH@",
"lnOk_NtPs@vKdXtPIbKiLcCcXbYge@t\\lG",
"j~RklOdPpBhFmx@|]so@~p@Ax^dLzPx]l`@nZ",
"mVad\\`g@HrN_Kja@zGly@|X|JpRno@~ZnG`OdYtKd]kGbPfNdHxi@rp@xr@m@dT`PnYeCfc@",
"vpIegSjg@dPtHwYx[xDpJfQfo@OhPkHbGrD",
"seCgiVrLtQp]xDvKhZlTbF",
"gw@inTvu@k@",
"toDsyQxi@cOf\\jAzTtNbbAon@",
"o@uoTfxDnBaFpqA",
"u`FwwUlAvSaM`d@hKdXqExOpp@xx@vJlf@~@nkC",
"yg^wlCnCv`@dcBg^zmAmA",
"gpXulCnoBJ",
"w_UilCtdBm@",
"{mt@cfIrSrEbvA_GdVjDjHdNfSz@rWgLrdAd^n[gEfZpi@h{AkQfzAik@n`@bShWv^rDrj@",
"i`c@_zEtBvd@|]jgAnCxyAvJrk@dF|RxdAh}@bZt{@aAlr@|wAtxAjVaJ~BuP`a@SjT|VjOkE",
"gkXxiHvUbLdKhj@|NrE",
"oum@|iTl[uBjpApLkBkiAzSeVpCme@eHud@tKcWb@if@xjAPmDqUz^FjBxIve@lA`X`s@pa@yG||@zLhe@}s@h`@asAlwDYz`AvM",
"}il@dfa@zqBnXhvC{Ghj@}\\veG`Fhd@g[ng@{@nbApU",
"euo@tra@rk@jIzf@nWzVwXj_BzTnm@`Az@r}Er|@dAAluD",
"onx@tcj@lwA`m@bw@rm@pf@b`A~`@~ChPlp@~f@pMzq@cBdw@aXn]lMfN|\\z{@vm@vk@jE~L_UyDae@`d@kz@zOkH",
"vraCimAxJtFdK{c@jPyRtSpTvxBm@Wbf@sc@lE`A|VnKmEfb@hIHjl@wZxUyHxb@r\\leE",
"jogCrkGf^e`@tQo@ig@s~@xn@g\\pd@jDpUyIla@nOnm@yFzc@q`Az[aO~Ro\\ph@s\\rO|D",
"xerCnHlx@ob@vP|H`t@uGfN{YrJ^n}@ub@",
"dabC~kk@`l@pGnWeuAp`@aeAuRo{@x_@mYhGcl@r]oi@",
"jrpB`lf@`@iRfy@}^`y@[zkBdQ~\\~u@p@r`@rWxiA",
"`uiBtgq@}]}Jk^`c@h@zp@p}A|z@|xCzpC",
"ppoBn_z@qg@sEu}@ho@eVy@kpBpiAcc@pi@pZr\\iPjb@",
"j|fCvia@kf@mbAzYqs@kM_TfJeVmWe^iCc`BmLeT`u@qcB",
"m_YgnYgi@jcAsJk@",
"saKor_B~^aC",
"fwYsqWnrBsApeAdN",
"oze@~jo@@xeFxv@|^p`@pCjbAiOnIwYtWcP|\\|]",
"xlyBpmj@`IkLhfAqAjWfq@vc@cl@vpAgNbs@nw@",
"rxfCnkTumAzB}L{QqvAyo@ypAqI~BvoB{bA~v@_eAhIqWjVgi@jK{XbQif@Sic@pQwNhpAfQ`@aWvgAyvBrAdH`c@uEtWca@nPyMze@bJfp@bPjZ_Erb@nR|K",
"z~oBb_f@nR|K"
].map(unpack);
function trace(lines){
 const p=new Path2D();
 for(const line of lines){
   p.moveTo(...line[0]);for(let i=1;i<line.length;i++)p.lineTo(...line[i]);
 }
 return p;
}
const continents=trace(land),boundaries=trace(borders);
const lib='https://cdn.jsdelivr.net/npm/maplibre-gl@5.12.0/dist/maplibre-gl';
let loading;
function engine(){
 if(window.maplibregl)return Promise.resolve(window.maplibregl);
 if(!loading)loading=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=lib+'.js';script.crossOrigin='anonymous';
   script.onload=()=>resolve(window.maplibregl);
   script.onerror=()=>{loading=null;script.remove();reject()};
   document.head.append(script);
 });
 return loading;
}
async function style(signal){
 const res=await fetch('https://tiles.openfreemap.org/styles/liberty',{signal});
 if(!res.ok)throw Error('Estilo indisponível');
 const s=await res.json();
 s.sources.eox={type:'raster',tiles:['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg'],tileSize:256,maxzoom:14};
 const satellite={id:'vf-eox',type:'raster',source:'eox',paint:{'raster-brightness-max':.84,'raster-opacity':.94,'raster-fade-duration':180}};
 const index=s.layers.findIndex(l=>l.type==='symbol'||['aeroway','transportation','building'].includes(l['source-layer']));
 s.layers.splice(Math.max(1,index),0,satellite);
 for(const l of s.layers){
   if(l.type==='symbol'&&l.layout?.['text-field']){
     l.paint={...l.paint,'text-color':'#fff8ee','text-halo-color':'#172132','text-halo-width':1.3};
   }
   if(l['source-layer']==='transportation'&&l.type==='line')l.paint={...l.paint,'line-opacity':.48};
 }
 return s;
}
const credits='<a href="https://s2maps.eu/">Sentinel-2 cloudless by EOX IT Services GmbH</a> · Copernicus Sentinel 2020 (mod.) · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a><br><a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://openmaptiles.org/">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
window.createFlightMap=(root,ports,reduce,light)=>{
 root.innerHTML='<div class="vf-gl"></div><canvas aria-hidden="true"></canvas><div class="vf-shade"></div><div class="vf-credit"></div>';
 const surface=root.firstChild,canvas=surface.nextSibling,ctx=canvas.getContext('2d'),credit=root.lastChild;
 const abort=new AbortController(),on=(el,type,fn,opt={})=>el.addEventListener(type,fn,{...opt,signal:abort.signal});
 const port=k=>[ports.get(k).lon,ports.get(k).lat];
 const labels=[...ports.values()].map(p=>[merc(port(p.code)),p]);
 for(const [city,x,y] of [['Goiana',-35,-7.56],['Itamaracá',-34.85,-7.75],['Caruaru',-35.97,-8.28],['Guarabira',-35.49,-6.85],['Olinda',-34.85,-8.01],['Itabaiana',-35.33,-7.33],['Mamanguape',-35.13,-6.84],['Timbaúba',-35.32,-7.51],['Carpina',-35.25,-7.85]]){
   labels.push([merc([x,y]),{city,local:true}]);
 }
 let pending=false,gl,ready=false,disposed=false,timeout,errors=0,auto=true,drag,view,route,at,zoom,w,h,dpr,frame,runway;
 function attribution(){
   credit.innerHTML=ready?credits:'Mapa local · Natural Earth · OurAirports';
   for(const link of credit.querySelectorAll('a')){link.target='_blank';link.rel='noopener noreferrer'}
 }
 function fallback(){
   clearTimeout(timeout);const old=gl;gl=null;ready=false;
   old?.remove();surface.replaceChildren();attribution();draw();
 }
 async function online(){
   if(light||!navigator.onLine||disposed||gl||pending)return;
   pending=true;
   const signal=abort.signal;
   try{
     const [ml,s]=await Promise.all([engine(),style(signal)]);
     if(disposed||gl||!navigator.onLine)return;
     ml.setWorkerCount?.(1);
     gl=new ml.Map({container:surface,style:s,center:geo(at),zoom,interactive:false,attributionControl:false,renderWorldCopies:false,fadeDuration:0,pixelRatio:Math.min(1.5,dpr),maxTileCacheSize:72});
     const map=gl;
     timeout=setTimeout(()=>{if(gl===map&&!ready)fallback()},14000);
     map.on('error',e=>{
       if(map!==gl)return;
       if(e.sourceId==='eox'&&++errors===4)map.setLayoutProperty('vf-eox','visibility','none');
       if(!map.isStyleLoaded()&&!e.sourceId&&++errors>12)fallback();
     });
     map.on('load',()=>{
       if(map!==gl)return;
       clearTimeout(timeout);ready=true;attribution();draw();
     });
     map.on('webglcontextlost',()=>{if(gl===map)fallback()});
   }catch{if(!disposed)fallback()}finally{pending=false}
 }
 function resize(){
   w=root.clientWidth;h=root.clientHeight;dpr=Math.min(devicePixelRatio||1,2);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);gl?.resize();draw();
 }
 function set(data){
   const a=data.from,b=data.to||a;
   if(route?.a===a&&route.b===b)return;
   const path=arc(port(a),port(b));
   const points=Array.from({length:129},(_,i)=>merc(path(i/128)));
   route={a,b,path,points};runway=null;auto=true;
 }
 function fit(){
   const [x,y]=route.points[0],[u,v]=route.points.at(-1);
   return clamp(Math.log2(Math.min(w*.6/(Math.abs(u-x)||.0001),h*.53/(Math.abs(v-y)||.0001))/512),1,11);
 }
 function draw(){
   if(!route||!w||!h||document.hidden||disposed)return;
   const {a,b,points,path}=route,{ms,total,page}=view;
   const t=total?clamp(ms/total):0,air=page==='flying'||page==='landed';
   const pos=merc(path(t)),mid=merc(path(.5));
   if(auto){
     const full=fit(),near=ready?14.5:10.4,far=clamp(full+.8,2,10);
     const fade=reduce()?1:smooth(ms/3000),span=Math.min(30000,total*.22);
     const climb=smooth((Math.min(ms,total-ms)-Math.min(5500,span*.4))/span);
     const flightZoom=reduce()?far:near+(far-near)*climb;
     at=air?mid.map((c,i)=>c+(pos[i]-c)*fade):mid;
     zoom=air?full+(flightZoom-full)*fade:(a===b?7:full);
     if(page==='pass'){
       const p=points[0],q=points.at(-1);
       const space=Math.max(62,(h-355)/2-84);
       zoom=clamp(Math.log2(Math.min(w*.58/(Math.abs(p[0]-q[0])||.0001),space*.64/(Math.abs(p[1]-q[1])||.0001))/512),1,11);
       at=[(p[0]+q[0])/2,(p[1]+q[1])/2+(h/2-102-space*.5)/(512*2**zoom)];
     }
   }
   if(gl)gl.jumpTo({center:geo(at),zoom});
   const scale=512*2**zoom;
   const xy=([x,y])=>[(x-at[0])*scale+w/2,(y-at[1])*scale+h/2];
   ctx.clearRect(0,0,w,h);
   function line(p){
     ctx.beginPath();for(const q of p)ctx.lineTo(...xy(q));
   }
   if(!ready){
     const water=ctx.createLinearGradient(0,0,w,h);
     water.addColorStop(0,'#1e445a');water.addColorStop(1,'#102138');ctx.fillStyle=water;ctx.fillRect(0,0,w,h);
     ctx.save();ctx.translate(...xy([0,0]));ctx.scale(scale,scale);
     ctx.fillStyle='#27453f';ctx.strokeStyle='#568b83';ctx.lineWidth=1/scale;
     ctx.fill(continents,'evenodd');ctx.stroke(continents);
     ctx.setLineDash([4/scale,3/scale]);ctx.strokeStyle='#a9c8b67a';ctx.stroke(boundaries);ctx.restore();
     ctx.strokeStyle='#c9e2ff12';ctx.beginPath();
     const size=scale/2**Math.floor(zoom+2);
     for(let x=(w/2-at[0]*scale)%size;x<w;x+=size){ctx.moveTo(x,0);ctx.lineTo(x,h)}
     for(let y=(h/2-at[1]*scale)%size;y<h;y+=size){ctx.moveTo(0,y);ctx.lineTo(w,y)}
     ctx.stroke();
     ctx.font='12px system-ui';ctx.fillStyle='#b0c8cc';ctx.textAlign='left';
     const used=[];
     for(const [p,city] of labels){
       const [x,y]=xy(p);
       if((city.local&&zoom<8)||Math.hypot(x-w/2,y-h/2)<65||city.code===a||city.code===b||x<0||y<0||x>w||y>h||used.some(([u,v])=>Math.abs(u-x)<108&&Math.abs(v-y)<24))continue;
       ctx.fillRect(x,y,3,3);ctx.fillText(city.city,x+7,y+5);used.push([x,y]);
     }
   }
   if(a!==b){
     line(points);ctx.strokeStyle='#0c203488';ctx.lineWidth=3;ctx.stroke();
     ctx.lineWidth=1.4;ctx.strokeStyle='#fff';ctx.stroke();
   }
   let [px,py]=xy(pos);
   const [u,v]=xy(merc(path(t+.0001)));
   let heading=Math.atan2(v-py,u-px);
   const arrival=t>.5,code=arrival?b:a,center=arrival?points.at(-1):points[0];
   const [cx,cy]=xy(center);
   // Ajuste somente nos segundos de pista. O cruzeiro segue o arco geodésico.
   if(air&&!reduce()&&auto&&zoom>9){
     const left=total-ms;
     const k=arrival?smooth(1-left/6400):1-smooth((ms-4800)/4000);
     if(k>0){
       if(ready&&zoom>13&&runway?.code!==code){
         const paths=gl.queryRenderedFeatures().filter(f=>f.sourceLayer==='aeroway'&&f.properties.class==='runway'&&f.geometry.type==='LineString');
         let best=Infinity;
         for(const f of paths){
           const coords=f.geometry.coordinates.map(merc);
           for(let i=1;i<coords.length;i++){
             const [x,y]=xy(coords[i-1]),[x2,y2]=xy(coords[i]);
             const len=Math.hypot(x2-x,y2-y);
             if(len<10)continue;
             const angle=Math.atan2(y2-y,x2-x);
             const dx=Math.cos(angle),dy=Math.sin(angle);
             const offset=clamp((cx-x)*dx+(cy-y)*dy,0,len);
             const rx=x+dx*offset,ry=y+dy*offset,d=Math.hypot(cx-rx,cy-ry);
             if(d<best&&d<scale*.000045){best=d;runway={code,angle,x:(rx-cx)/scale,y:(ry-cy)/scale}}
           }
         }
       }
       const track=runway?.code===code?runway:null;
       let angle=track?.angle??heading;
       if(Math.cos(angle-heading)<0)angle+=Math.PI;
       const turn=Math.atan2(Math.sin(angle-heading),Math.cos(angle-heading));
       heading+=turn*k;
       const roll=arrival?smooth(1-left/4600)-1:smooth((ms-2800)/3700)*2-1;
       const length=Math.min(w*.2,h*.2,scale*.000018);
       px+=(cx+(track?.x||0)*scale+Math.cos(angle)*length*roll-px)*k;
       py+=(cy+(track?.y||0)*scale+Math.sin(angle)*length*roll-py)*k;
       if(!ready){
         ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.globalAlpha=k;
         ctx.fillStyle='#121f2e';ctx.fillRect(-110,-8,220,16);
         ctx.setLineDash([9,5]);ctx.beginPath();ctx.moveTo(-110,0);ctx.lineTo(110,0);ctx.stroke();ctx.restore();
       }
     }
   }
   function tag(p,key){
     const [x,y]=xy(p);
     if(x<0||x>w||y<0||y>h)return;
     ctx.fillStyle='#f2c230';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();
     const tx=clamp(x,36,w-36),ty=y+(view.page==='pass'?(y<100?30:-26):y<50?35:-35);
     ctx.fillStyle='#1b1a17';ctx.beginPath();ctx.roundRect(tx-31,ty-13,62,26,7);ctx.fill();
     ctx.textAlign='center';ctx.fillStyle='#f2c230';ctx.font='bold 14px Consolas,monospace';ctx.fillText('✈ '+key,tx,ty+5);
   }
   tag(points[0],a);if(a!==b)tag(points.at(-1),b);
   if(air){
     ctx.save();ctx.translate(px,py);ctx.rotate(heading);
     ctx.fillStyle='#fff';ctx.strokeStyle='#10203399';ctx.lineWidth=1.5;
     ctx.beginPath();ctx.moveTo(20,0);ctx.quadraticCurveTo(18,-3,13,-3);
     for(const [x,y] of [[5,-3],[-5,-19],[-8,-19],[-4,-3],[-13,-2],[-17,-8],[-19,-8],[-17,0],[-19,8],[-17,8],[-13,2],[-4,3],[-8,19],[-5,19],[5,3],[13,3]])ctx.lineTo(x,y);
     ctx.quadraticCurveTo(18,3,20,0);ctx.stroke();ctx.fill();ctx.restore();
   }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
 on(root,'pointerdown',e=>{
   if(view.page!=='flying'||e.target.closest('a'))return;
   root.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId];
 });
 on(root,'pointermove',e=>{
   if(!drag||e.pointerId!==drag[2])return;
   auto=false;const scale=512*2**zoom;
   at=[clamp(at[0]-(e.clientX-drag[0])/scale,.04,.94),clamp(at[1]-(e.clientY-drag[1])/scale,.26,.72)];
   drag=[e.clientX,e.clientY,e.pointerId];schedule();
 });
 on(root,'lostpointercapture',()=>drag=null);
 on(root,'wheel',e=>{
   if(view.page!=='flying')return;
   e.preventDefault();auto=false;zoom=clamp(zoom-e.deltaY*.003,1,ready?16:11);schedule();
 },{passive:false});
 on(window,'resize',resize);on(window,'offline',fallback);on(window,'online',online);
 on(document,'visibilitychange',()=>{if(!document.hidden)resize()});
 attribution();resize();
 function book(lines){
   const box=root.parentNode?.querySelector('.vf-bookmap');
   if(!box)return;
   const sheet=document.createElement('canvas'),c=sheet.getContext('2d');
   const W=sheet.width=840,H=sheet.height=380;
   box.replaceChildren(sheet);
   const paths=lines.map(({from,to,ratio})=>{
     const route=arc(port(from),port(to));
     return {from,to,ratio,pts:Array.from({length:65},(_,i)=>merc(route(i*ratio/64)))};
   });
   let west=1,east=0,north=1,south=0;
   const include=([x,y])=>{west=Math.min(west,x);east=Math.max(east,x);north=Math.min(north,y);south=Math.max(south,y)};
   if(!paths.length){include(merc([-70,-35]));include(merc([-32,6]))}
   for(const path of paths)path.pts.forEach(include);
   const scale=Math.min((W-90)/(east-west||.001),(H-85)/(south-north||.001),160000);
   c.fillStyle='#112638';c.fillRect(0,0,W,H);c.save();
   c.translate(W/2-scale*(west+east)/2,H/2-scale*(south+north)/2);c.scale(scale,scale);
   c.fillStyle='#2a4946';c.strokeStyle='#799594';c.lineWidth=1/scale;
   c.fill(continents,'evenodd');c.stroke(continents);c.strokeStyle='#507269';c.stroke(boundaries);
   c.restore();
   const xy=([x,y])=>[W/2+(x-(west+east)/2)*scale,H/2+(y-(north+south)/2)*scale];
   const dots=new Map();
   for(const {from,to,pts,ratio} of paths){
     c.beginPath();for(const p of pts)c.lineTo(...xy(p));
     c.setLineDash(ratio<1?[7,6]:[]);c.strokeStyle=ratio<1?'#afc9d9':'#ffedb4';c.lineWidth=2.4;c.stroke();
     dots.set(from,pts[0]);if(ratio===1)dots.set(to,pts[64]);
   }
   const placed=[];c.font='bold 24px Consolas,monospace';
   for(const [code,p] of dots){
     const [x,y]=xy(p);
     c.fillStyle='#ffce47';c.beginPath();c.arc(x,y,6,0,7);c.fill();
     const tx=x>W-96?x-69:x+13;
     if(placed.some(([a,b])=>Math.abs(a-tx)<65&&Math.abs(b-y)<30))continue;
     placed.push([tx,y]);c.fillStyle='#0b1621';c.fillRect(tx-4,y-16,56,32);
     c.fillStyle='#ffdc80';c.fillText(code,tx,y+8);
   }
 }
 return {
   book,
   show(f,page,ms=0){
     set(f);view=page==='summary'&&f.status==='completed'?{page:'landed',ms:f.focused,total:f.minutes*60000}:{page,ms,total:f.minutes*60000||0};auto=true;draw();
     if(!gl&&at)online();
   },
   tick(ms){if(view&&view.ms!==ms){view.ms=ms;try{draw()}catch{fallback()}}},
   center(){auto=true;draw()},
   destroy(){disposed=true;clearTimeout(timeout);cancelAnimationFrame(frame);abort.abort();gl?.remove();root.remove()}
 };
};
})();
