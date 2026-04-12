<!DOCTYPE html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
:root{
  --bg:#f5efe6;--bg2:#ede5d8;--bg3:#e3d9c8;--bg4:#d4c8b4;
  --card:#faf6f0;--card2:#f0e8da;
  --b1:rgba(139,118,90,.18);--b2:rgba(139,118,90,.32);--b3:rgba(139,118,90,.5);
  --t1:#2d2417;--t2:#6b5a44;--t3:#9c8a73;--tinv:#faf6f0;
  --needs:#3d6b5f;--needs-bg:rgba(61,107,95,.1);
  --wants:#a0521a;--wants-bg:rgba(160,82,26,.1);
  --cult:#5f4a8f;--cult-bg:rgba(95,74,143,.1);
  --unex:#8a6a18;--unex-bg:rgba(138,106,24,.1);
  --inc:#256b47;--inc-bg:rgba(37,107,71,.1);
  --pass:#185880;--pass-bg:rgba(24,88,128,.1);
  --pos:#256b47;--neg:#9b2f25;
  --acc:#a0521a;--gold:#8a6a18;
  --over:#9b2f25;--over-bg:rgba(155,47,37,.08);
  --under:#256b47;--under-bg:rgba(37,107,71,.08);
  --r:14px;--rs:9px;
  --tab:58px;--hdr:62px;
  --st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);
  --fs:'Lora',Georgia,serif;--fn:'IBM Plex Sans','Helvetica Neue',sans-serif;--fm:'IBM Plex Mono','Courier New',monospace;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:var(--fn);background:var(--bg);color:var(--t1);overflow:hidden;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;user-select:none;font-size:14px;line-height:1.5}
input,select,textarea{font-family:var(--fn)}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ── Shell ── */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}
.hdr{flex-shrink:0;height:calc(var(–hdr) + var(–st));padding-top:var(–st);background:var(–bg);border-bottom:1.5px solid var(–b2);display:flex;align-items:flex-end;padding-bottom:12px;padding-inline:18px;gap:8px;z-index:50}
.hdr-title{font-family:var(–fs);font-size:20px;font-weight:700;flex:1;color:var(–t1)}
.hdr-title em{color:var(–acc);font-style:italic}
.hdr-pill{font-family:var(–fm);font-size:10.5px;color:var(–t2);background:var(–bg3);border:1px solid var(–b2);border-radius:18px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.tabbar{flex-shrink:0;height:calc(var(–tab) + var(–sb));padding-bottom:var(–sb);background:var(–card);border-top:1.5px solid var(–b2);display:flex;align-items:stretch;z-index:50}
.ti{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding-top:6px;-webkit-tap-highlight-color:transparent}
.ti:active{opacity:.7}
.ti-ico{font-size:18px}
.ti-lbl{font-size:9.5px;font-weight:600;color:var(–t3);letter-spacing:.5px;text-transform:uppercase}
.ti.on .ti-lbl{color:var(–acc)}
.ti.on .ti-ico{transform:scale(1.1)}
.page{display:none;animation:pgIn .2s ease;padding-bottom:28px}
.page.on{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}

/* ── Sections ── */
.s{padding:13px 15px 0}
.s-ttl{font-family:var(–fs);font-size:11.5px;font-weight:600;color:var(–t3);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:9px;padding-left:2px}
.card{background:var(–card);border:1px solid var(–b1);border-radius:var(–r);overflow:hidden}

/* ── Dropdown row ── */
.dr{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.dr-lbl{font-size:11.5px;color:var(–t2);font-weight:500;flex-shrink:0}
.sel{appearance:none;-webkit-appearance:none;background:var(–card);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:12px;font-weight:500;padding:5px 26px 5px 9px;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 8px center;cursor:pointer;outline:none;flex-shrink:0}
.sel:focus{border-color:var(–acc)}
.seg{display:flex;background:var(–bg3);border:1px solid var(–b1);border-radius:7px;padding:2px;gap:2px;flex-shrink:0}
.segb{padding:5px 11px;border-radius:5px;border:none;background:none;color:var(–t2);font-size:11.5px;font-weight:500;cursor:pointer;font-family:var(–fn);transition:all .15s;white-space:nowrap}
.segb.on{background:var(–card);color:var(–t1);box-shadow:0 1px 3px rgba(0,0,0,.12)}

/* ── Hero ── */
.hero{margin:13px 15px 10px;background:var(–t1);border-radius:16px;padding:20px 18px 16px;position:relative;overflow:hidden}
.hero::after{content:’’;position:absolute;top:-35px;right:-25px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.04);pointer-events:none}
.h-eye{font-family:var(–fm);font-size:9.5px;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.h-net{font-family:var(–fs);font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1;color:#fff}
.h-net.pos{color:#7ee8a8}
.h-net.neg{color:#f09090}
.h-row{display:flex;gap:0;margin-top:13px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
.h-item{flex:1;min-width:0;padding-right:12px}
.h-item-l{font-size:9px;color:rgba(255,255,255,.4);letter-spacing:.7px;text-transform:uppercase;margin-bottom:2px;font-family:var(–fn);white-space:nowrap}
.h-item-v{font-family:var(–fm);font-size:12.5px;font-weight:500;color:#fff;white-space:nowrap}
.h-item-v.g{color:#7ee8a8}
.h-item-v.r{color:#f09090}
.h-item-v.b{color:#90c8f0}

/* ── Month scroller ── */
.mscroll{display:flex;gap:6px;padding:4px 15px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mscroll::-webkit-scrollbar{display:none}
.mchip{flex-shrink:0;padding:5px 12px;border-radius:16px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);cursor:pointer;transition:all .15s}
.mchip.on{background:var(–acc);border-color:var(–acc);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── KK summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 15px;margin-top:2px}
.kk-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:11px 12px;position:relative}
.kk-card::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.cult::before{background:var(–cult)}
.kk-card.unex::before{background:var(–unex)}
.kk-l{font-size:9.5px;color:var(–t3);letter-spacing:.6px;text-transform:uppercase;margin-bottom:4px}
.kk-v{font-family:var(–fm);font-size:16px;font-weight:500;color:var(–t1)}
.kk-s{font-size:10px;color:var(–t3);margin-top:2px}

/* ── Transaction list ── */
.tx-grp-hdr{font-size:10.5px;color:var(–t3);padding:10px 3px 4px;font-family:var(–fm);letter-spacing:.5px}
.tx-wrap{position:relative;border-radius:var(–rs);margin-bottom:5px;overflow:hidden}
.tx-del-bg{position:absolute;right:0;top:0;bottom:0;width:75px;background:rgba(155,47,37,.13);display:flex;align-items:center;justify-content:center;color:var(–neg);font-size:17px}
.tx-row{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);cursor:pointer;position:relative;overflow:hidden;transition:border-color .15s;will-change:transform}
.tx-row::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-row.needs::before{background:var(–needs)}
.tx-row.wants::before{background:var(–wants)}
.tx-row.cult::before{background:var(–cult)}
.tx-row.unex::before{background:var(–unex)}
.tx-row.income::before{background:var(–inc)}
.tx-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.tx-row.needs .tx-ico{background:var(–needs-bg)}
.tx-row.wants .tx-ico{background:var(–wants-bg)}
.tx-row.cult .tx-ico{background:var(–cult-bg)}
.tx-row.unex .tx-ico{background:var(–unex-bg)}
.tx-row.income .tx-ico{background:var(–inc-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–t1)}
.tx-sub{font-size:10.5px;color:var(–t3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-right{text-align:right;flex-shrink:0}
.tx-amt{font-family:var(–fm);font-size:13.5px;font-weight:500;color:var(–t1);white-space:nowrap}
.tx-row.income .tx-amt{color:var(–inc)}
.tx-date-sub{font-size:9.5px;color:var(–t3);margin-top:1px;font-family:var(–fm)}

/* ── FAB ── */
.fab{position:fixed;bottom:calc(var(–tab) + var(–sb) + 13px);right:calc(50% - 215px + 13px);width:52px;height:52px;border-radius:15px;background:var(–acc);border:none;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 5px 18px rgba(160,82,26,.38);display:flex;align-items:center;justify-content:center;transition:all .18s;z-index:100}
.fab:active{transform:scale(.9)}

/* ── Budget vs Actual ── */
.bvsa{width:100%;border-collapse:collapse;table-layout:fixed}
.bvsa th{padding:7px 7px;color:var(–t3);font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);text-align:right;background:var(–bg2);white-space:nowrap}
.bvsa th:first-child{text-align:left;width:30%}
.bvsa th:nth-child(2){width:17%}
.bvsa th:nth-child(3){width:17%}
.bvsa th:nth-child(4){width:36%}
.bvsa td{padding:8px 7px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;vertical-align:middle}
.bvsa td:first-child{text-align:left;font-family:var(–fn);font-size:12px;font-weight:500}
.bvsa tr:last-child td{border-bottom:none}
.bvsa .tot td{background:var(–bg2);border-top:1.5px solid var(–b2);font-weight:700;border-bottom:none}
.kk-name{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:500}
.kk-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.dv{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dv-a{font-size:11px;font-weight:600;font-family:var(–fm);white-space:nowrap}
.dv-p{font-size:9.5px;font-family:var(–fm);white-space:nowrap}
.dv.ov .dv-a,.dv.ov .dv-p{color:var(–over)}
.dv.un .dv-a,.dv.un .dv-p{color:var(–under)}
.dv.ze .dv-a,.dv.ze .dv-p{color:var(–t3)}

/* ── Budget edit ── */
.be-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–b1)}
.be-row:last-of-type{border-bottom:none}
.be-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.be-lbl{flex:1;font-size:13px;font-weight:500}
.be-inp{width:95px;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13.5px;padding:7px 9px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.be-inp:focus{border-color:var(–acc)}

/* ── Bar+Line chart ── */
.chart-lg{display:flex;gap:10px;padding:6px 2px 0;flex-wrap:wrap}
.clg-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–t2)}
.clg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.clg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}

/* ── Analytics ── */
.ac-ctrl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.ac-stat-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}
.ac-stat{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:9px 8px;text-align:center}
.ac-sl{font-size:9px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.ac-sv{font-family:var(–fm);font-size:12.5px;font-weight:600;color:var(–t1)}
.ac-sv.pos{color:var(–pos)}
.ac-sv.neg{color:var(–neg)}

/* ── Pie chart ── */
.pie-sec{display:flex;align-items:flex-start;gap:12px}
.pie-wr{position:relative;flex-shrink:0;width:110px;height:110px}
.pie-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
.pie-ca{font-family:var(–fm);font-size:10.5px;font-weight:600;color:var(–t1);line-height:1.2}
.pie-cl{font-size:8.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.pie-lgnd{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;padding-top:4px}
.pie-lr{display:flex;align-items:center;gap:5px;min-width:0}
.pie-ld{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.pie-ln{flex:1;font-size:11px;color:var(–t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-lp{font-family:var(–fm);font-size:10px;color:var(–t3);flex-shrink:0;margin-left:3px}
.pie-la{font-family:var(–fm);font-size:9.5px;color:var(–t3);flex-shrink:0}

/* ── Net table ── */
.nt{width:100%;border-collapse:collapse;font-size:11.5px}
.nt th{padding:7px 8px;color:var(–t3);font-size:9px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);background:var(–bg2);text-align:right;white-space:nowrap}
.nt th:first-child{text-align:left}
.nt td{padding:8px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;white-space:nowrap}
.nt td:first-child{text-align:left;font-family:var(–fn);font-size:11.5px;font-weight:500}
.nt tr:last-child td{border-bottom:none}
.nt .hi td{background:rgba(160,82,26,.05);font-weight:700}
.pos{color:var(–pos)}.neg{color:var(–neg)}

/* ── Bar chart ── */
.br-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.br-l{font-size:11px;width:90px;flex-shrink:0;color:var(–t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.br-tr{flex:1;height:7px;background:var(–bg3);border-radius:3px;overflow:hidden}
.br-f{height:100%;border-radius:3px;transition:width .45s cubic-bezier(.34,1.56,.64,1)}
.br-v{font-family:var(–fm);font-size:10.5px;color:var(–t2);width:58px;text-align:right;flex-shrink:0}

/* ── Overlay / Sheet ── */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);width:100%;max-width:430px;background:var(–card);border-radius:20px 20px 0 0;border:1px solid var(–b2);border-bottom:none;z-index:201;transition:transform .3s cubic-bezier(.32,.72,0,1);max-height:92vh;display:flex;flex-direction:column;padding-bottom:var(–sb)}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sh-hdl{width:32px;height:4px;background:var(–bg4);border-radius:2px;margin:10px auto 0;flex-shrink:0}
.sh-hdr{padding:14px 17px 11px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(–b1)}
.sh-ttl{font-family:var(–fs);font-size:16px;font-weight:700;color:var(–t1)}
.sh-x{width:26px;height:26px;border-radius:50%;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.sh-body{flex:1;overflow-y:auto;padding:14px 17px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:14px}
.flbl{font-size:10px;color:var(–t3);letter-spacing:.9px;text-transform:uppercase;margin-bottom:6px;display:block;font-family:var(–fm)}
.fi,.fse{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:14px;padding:10px 12px;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .18s;user-select:text;-webkit-user-select:text}
.fi:focus,.fse:focus{border-color:var(–acc)}
.fi::placeholder{color:var(–t3)}
.fse{cursor:pointer;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.fa-wr{display:flex;align-items:center;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);overflow:hidden;transition:border-color .18s}
.fa-wr:focus-within{border-color:var(–acc)}
.fa-cur{padding:10px 7px 10px 12px;font-family:var(–fm);font-size:13px;color:var(–t3);flex-shrink:0}
.fa-inp{flex:1;background:none;border:none;color:var(–t1);font-family:var(–fm);font-size:18px;font-weight:500;padding:9px 12px 9px 0;outline:none;user-select:text;-webkit-user-select:text}
.fa-inp::placeholder{color:var(–t3);font-size:18px}

/* ── Type pills ── */
.pills{display:flex;gap:6px;flex-wrap:wrap}
.pill{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;border:1.5px solid;cursor:pointer;transition:all .15s}
.pill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.pill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.pill[data-t=“cult”]{border-color:var(–cult);color:var(–cult)}
.pill[data-t=“unex”]{border-color:var(–unex);color:var(–unex)}
.pill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.pill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.pill.on[data-t=“cult”]{background:var(–cult);color:#fff}
.pill.on[data-t=“unex”]{background:var(–unex);color:#fff}

/* ── Calendar ── */
.dbtn{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13px;padding:10px 12px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:border-color .18s}
.dbtn:active{border-color:var(–acc)}
.cal{background:var(–bg2);border:1px solid var(–b2);border-radius:var(–r);padding:12px 10px;margin-top:6px;display:none;width:100%}
.cal.on{display:block}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.cal-nv{width:30px;height:30px;border-radius:7px;background:var(–bg3);border:1px solid var(–b1);color:var(–t1);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cal-nv:active{transform:scale(.88)}
.cal-my{font-family:var(–fs);font-size:14px;font-weight:700;color:var(–t1)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:31px;gap:2px}
.cal-dn{display:flex;align-items:center;justify-content:center;font-size:9.5px;color:var(–t3);letter-spacing:.3px;font-family:var(–fm);height:22px}
.cal-d{display:flex;align-items:center;justify-content:center;font-size:12.5px;border-radius:7px;cursor:pointer;transition:all .12s;color:var(–t1)}
.cal-d:not(.emp):hover{background:var(–bg4)}
.cal-d.tod{color:var(–acc);font-weight:700}
.cal-d.sel{background:var(–acc);color:#fff;font-weight:700}
.cal-d.emp{pointer-events:none}
.cal-d:active:not(.emp){transform:scale(.86)}

/* ── Buttons ── */
.btn{width:100%;padding:13px;border-radius:var(–rs);background:var(–acc);border:none;color:#fff;font-family:var(–fn);font-size:14.5px;font-weight:600;cursor:pointer;transition:all .18s;margin-top:4px}
.btn:active{transform:scale(.97);opacity:.9}
.btn.inc{background:var(–inc);color:#fff}
.btn.dng{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25);margin-top:8px}
.edit-banner{background:rgba(160,82,26,.08);border:1px solid rgba(160,82,26,.2);border-radius:var(–rs);padding:7px 10px;margin-bottom:11px;font-size:11.5px;color:var(–acc);display:flex;align-items:center;gap:6px}

/* ── Category manage ── */
.cm-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(–b1)}
.cm-r:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-n{font-size:13px;font-weight:500}
.cm-t{font-size:10.5px;color:var(–t3);margin-top:1px}
.cm-del{width:26px;height:26px;border-radius:7px;background:rgba(155,47,37,.1);border:none;color:var(–neg);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add-r{display:flex;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(–b1)}
.add-i{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:13px;padding:8px 10px;outline:none;user-select:text;-webkit-user-select:text}
.add-i:focus{border-color:var(–acc)}
.add-b{padding:8px 12px;background:var(–acc);border:none;border-radius:var(–rs);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.add-b.inc{background:var(–inc)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(–b1);transition:background .12s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.si-t{flex:1}
.si-title{font-size:13.5px;font-weight:500}
.si-sub{font-size:11px;color:var(–t3);margin-top:1px}
.si-arr{color:var(–t3);font-size:13px}

/* ── Import ── */
.it-tog{display:flex;gap:6px;margin-bottom:12px}
.itb{flex:1;padding:8px;border-radius:var(–rs);border:1.5px solid var(–b2);background:none;color:var(–t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;font-family:var(–fn)}
.itb.exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itb.inc{border-color:var(–inc);color:var(–inc);background:var(–inc-bg)}
.uz{border:2px dashed var(–b2);border-radius:var(–r);padding:22px 14px;text-align:center;cursor:pointer;transition:all .15s;margin-bottom:12px}
.uz:active,.uz.hov{border-color:var(–acc);background:rgba(160,82,26,.04)}
.uz-ico{font-size:26px;margin-bottom:7px}
.uz-t{font-size:13px;color:var(–t2);line-height:1.4}
.uz-s{font-size:11px;color:var(–t3);margin-top:4px}
.cm-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.cml{font-size:11.5px;color:var(–t2);width:80px;flex-shrink:0}
.csel{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-size:12px;padding:6px 8px;outline:none;appearance:none;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.csel:focus{border-color:var(–acc)}
.prev-b{background:var(–bg2);border:1px solid var(–b1);border-radius:var(–rs);padding:10px 12px;margin-bottom:10px;display:none}
.prev-b.on{display:block}
.prev-r{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(–b1);font-size:11px}
.prev-r:last-child{border-bottom:none}
.prev-dt{font-family:var(–fm);color:var(–t3);flex-shrink:0;width:72px;font-size:10.5px}
.prev-de{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prev-am{font-family:var(–fm);font-weight:500;flex-shrink:0}
.prev-am.ea{color:var(–wants)}
.prev-am.ia{color:var(–inc)}
.p-stats{display:flex;gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(–b1)}
.pst{flex:1;text-align:center}
.pst-v{font-family:var(–fm);font-size:14px;font-weight:600}
.pst-l{font-size:9.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.4px;margin-top:2px}

/* ── Toast ── */
.toast{position:fixed;top:calc(var(–hdr) + var(–st) + 8px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(–t1);border-radius:16px;padding:8px 17px;font-size:12px;font-weight:500;z-index:500;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap;max-width:88vw;color:var(–tinv)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–pos)}
.toast.err{background:var(–neg)}
.toast.inf{background:var(–gold)}

/* ── Confirm ── */
.cf{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .2s}
.cf.on{pointer-events:all;opacity:1}
.cf-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.cf-box{position:relative;background:var(–card);border:1px solid var(–b2);border-radius:18px 18px 0 0;width:100%;max-width:430px;padding:20px 17px calc(17px + var(–sb));transform:translateY(100%);transition:transform .25s cubic-bezier(.32,.72,0,1)}
.cf.on .cf-box{transform:translateY(0)}
.cf-t{font-family:var(–fs);font-size:15px;font-weight:700;margin-bottom:5px}
.cf-s{font-size:12.5px;color:var(–t2);line-height:1.5;margin-bottom:16px}
.cf-acts{display:flex;gap:8px}
.cfb{flex:1;padding:12px;border-radius:var(–rs);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:var(–fn)}
.cfb-c{background:var(–bg3);color:var(–t2)}
.cfb-d{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25)}

/* ── Empty ── */
.empty{text-align:center;padding:40px 16px;color:var(–t3)}
.empty-ico{font-size:34px;margin-bottom:10px}
.empty-txt{font-size:13px;line-height:1.6}

/* ── Budget detail: per-category edit rows ── */
.bd-kk-hdr{display:flex;align-items:center;gap:7px;padding:9px 0 5px;border-top:1.5px solid var(–b2);margin-top:4px}
.bd-kk-hdr:first-child{border-top:none;padding-top:0;margin-top:0}
.bd-kk-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.bd-kk-ttl{font-size:12.5px;font-weight:600;color:var(–t1);flex:1}
.bd-kk-sum{font-family:var(–fm);font-size:12px;font-weight:600;color:var(–t2)}
.bd-cat-row{display:flex;align-items:center;gap:7px;padding:5px 0 5px 14px;border-bottom:1px solid var(–b1)}
.bd-cat-row:last-of-type{border-bottom:none}
.bd-cat-name{flex:1;font-size:12px;color:var(–t2)}
.bd-cat-inp{width:90px;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-family:var(–fm);font-size:13px;padding:5px 8px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.bd-cat-inp:focus{border-color:var(–acc)}
/* ── KK total mini cards ── */
.kk-tot-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:8px 10px}
.kk-tot-lbl{font-size:9.5px;color:var(–t3);margin-bottom:3px;letter-spacing:.4px;text-transform:uppercase;font-family:var(–fn)}
.kk-tot-val{font-family:var(–fm);font-size:14px;font-weight:600;color:var(–t1)}
</style>

</head>
<body>
<div id="app">

<!-- HEADER -->

<div class="hdr">
  <div class="header-title hdr-title">家計簿 <em>Kakeibo</em></div>
  <div class="hdr-pill" id="hdrPill" onclick="goToday()">Today</div>
</div>

<!-- CONTENT -->

<div class="content" id="contentArea">

  <!-- ═══ JOURNAL PAGE ═══ -->

  <div class="page on" id="pg-journal">
    <div class="hero" id="heroCard">
      <div class="h-eye">Net Position · <span id="hLbl">—</span></div>
      <div class="h-net" id="hNet">S$ 0.00</div>
      <div class="h-row">
        <div class="h-item"><div class="h-item-l">Income</div><div class="h-item-v g" id="hInc">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Expenses</div><div class="h-item-v r" id="hExp">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Exp</div><div class="h-item-v r" id="hYTDE">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="mScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Kakeibo Breakdown</div>
      <div class="kk-grid">
        <div class="kk-card needs"><div class="kk-l">🏠 Needs</div><div class="kk-v" id="kkN">0.00</div><div class="kk-s" id="kkNc">0 items</div></div>
        <div class="kk-card wants"><div class="kk-l">✨ Wants</div><div class="kk-v" id="kkW">0.00</div><div class="kk-s" id="kkWc">0 items</div></div>
        <div class="kk-card cult"><div class="kk-l">📚 Culture</div><div class="kk-v" id="kkC">0.00</div><div class="kk-s" id="kkCc">0 items</div></div>
        <div class="kk-card unex"><div class="kk-l">⚡ Unexpected</div><div class="kk-v" id="kkU">0.00</div><div class="kk-s" id="kkUc">0 items</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:14px;padding-bottom:72px">
      <div class="s-ttl">Expense Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="txList"></div>
    </div>
  </div>

  <!-- ═══ BUDGET PAGE ═══ -->

  <div class="page" id="pg-budget">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Budget vs Actual</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="bYearSel"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="bMonthSel"></select>
        <div class="mchip" onclick="openSheet('budgetEditSh')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants);font-size:11px;padding:5px 10px">✏️ Set Budget</div>
      </div>
      <div class="card">
        <table class="bvsa">
          <thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Deviation</th></tr></thead>
          <tbody id="bvsaBody"></tbody>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:15px;padding-bottom:72px">
      <div class="s-ttl">Monthly Budget vs Actual</div>
      <div class="card" style="padding:13px 11px 10px">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="chart-lg" id="bvaLg"></div>
      </div>
    </div>
  </div>

  <!-- ═══ ANALYTICS PAGE ═══ -->

  <div class="page" id="pg-analytics">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Period</div>
      <div class="ac-ctrl">
        <div class="seg">
          <button class="segb on" id="acBtnM" onclick="setAcMode('month')">Monthly</button>
          <button class="segb" id="acBtnA" onclick="setAcMode('accum')">Accumulated</button>
        </div>
        <select class="sel" id="acYear"></select>
        <select class="sel" id="acMon"></select>
      </div>
      <div style="font-size:10.5px;color:var(--t3);font-family:var(--fm);padding:3px 2px 8px" id="acLblRow">—</div>
      <div class="ac-stat-g">
        <div class="ac-stat"><div class="ac-sl">Income</div><div class="ac-sv pos" id="acInc">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Expenses</div><div class="ac-sv neg" id="acExp">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Net</div><div class="ac-sv" id="acNet">0.00</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Expense Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="ePieSvg"></svg><div class="pie-ctr" id="ePieCtr"></div></div>
          <div class="pie-lgnd" id="ePieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Income Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="iPieSvg"></svg><div class="pie-ctr" id="iPieCtr"></div></div>
          <div class="pie-lgnd" id="iPieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Monthly Net Position</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="ntYearSel" onchange="renderNetTable()"></select>
      </div>
      <div class="card" style="overflow:auto">
        <table class="nt" id="ntTbl">
          <thead><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th><th>Exp/Inc%</th></tr></thead>
          <tbody id="ntBody"></tbody>
          <tfoot><tr id="ntFoot"><td colspan="5" style="padding:7px 8px;font-size:10.5px;color:var(--t3);text-align:center;font-style:italic;font-family:var(--fn)">Full year summary</td></tr></tfoot>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Spending by Category <span style="font-size:9.5px;color:var(--t3);font-family:var(--fm);font-weight:400">— follows period above</span></div>
      <div class="card" style="padding:12px 11px"><div id="catBars"></div></div>
    </div>
  </div>

  <!-- ═══ INCOME PAGE ═══ -->

  <div class="page" id="pg-income">
    <div class="hero" style="background:linear-gradient(135deg,#162a20 0%,#1a3228 100%);border-color:rgba(37,107,71,.25)">
      <div class="h-eye" style="color:rgba(126,232,168,.4)">Total Income · <span id="iLbl">—</span></div>
      <div class="h-net pos" id="hIncT">S$ 0.00</div>
      <div class="h-row" style="border-color:rgba(126,232,168,.1)">
        <div class="h-item"><div class="h-item-l">Active</div><div class="h-item-v g" id="hAct">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Passive</div><div class="h-item-v b" id="hPas">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Inc</div><div class="h-item-v g" id="hIYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hINYTD">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="iMScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Income by Category</div>
      <div class="card" style="padding:12px 11px"><div id="incBars"></div></div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Income Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="incTxList"></div>
    </div>
  </div>

  <!-- ═══ SETTINGS PAGE ═══ -->

  <div class="page" id="pg-settings">
    <div class="s"><div class="s-ttl" style="padding-top:8px">Manage</div></div>
    <div class="card" style="margin:0 15px">
      <div class="si" onclick="openSheet('catSh')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-t"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('incCatSh')"><div class="si-ico" style="background:var(--inc-bg)">💼</div><div class="si-t"><div class="si-title">Income Categories</div><div class="si-sub">Active / passive types</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('budgetEditSh')"><div class="si-ico" style="background:var(--unex-bg)">🎯</div><div class="si-t"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set per-month Kakeibo budgets</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('importSh')"><div class="si-ico" style="background:var(--cult-bg)">📂</div><div class="si-t"><div class="si-title">Import Statement</div><div class="si-sub">CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('divSh')"><div class="si-ico" style="background:var(--pass-bg)">📈</div><div class="si-t"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-t"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="document.getElementById('backupIn').click()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-t"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
    </div>
    <div class="s" style="margin-top:16px">
      <div class="s-ttl">Kakeibo Philosophy</div>
      <div class="card" style="margin:0;padding:12px 13px">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5">
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport, insurance</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment, travel</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--cult);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, wellness, personal growth</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--unex);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical, one-off costs</div></div>
        </div>
      </div>
    </div>
    <div style="text-align:center;padding:18px;font-family:var(--fs);font-style:italic;font-size:11.5px;color:var(--t3)">家計簿 · Your personal money journal · v7.0</div>
  </div>

</div><!-- /content -->

<!-- TAB BAR -->

<div class="tabbar">
  <div class="ti on" id="tab-journal" onclick="goTab('journal')"><div class="ti-ico">📔</div><div class="ti-lbl">Journal</div></div>
  <div class="ti" id="tab-budget" onclick="goTab('budget')"><div class="ti-ico">🎯</div><div class="ti-lbl">Budget</div></div>
  <div class="ti" id="tab-analytics" onclick="goTab('analytics')"><div class="ti-ico">📊</div><div class="ti-lbl">Analytics</div></div>
  <div class="ti" id="tab-income" onclick="goTab('income')"><div class="ti-ico">💰</div><div class="ti-lbl">Income</div></div>
  <div class="ti" id="tab-settings" onclick="goTab('settings')"><div class="ti-ico">⚙️</div><div class="ti-lbl">More</div></div>
</div>
</div><!-- /app -->

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<div class="toast" id="toast"></div>
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM -->

<div class="cf" id="cfDlg">
  <div class="cf-bg" onclick="closeCf()"></div>
  <div class="cf-box">
    <div class="cf-t" id="cfT">Delete entry?</div>
    <div class="cf-s" id="cfS">This action cannot be undone.</div>
    <div class="cf-acts"><button class="cfb cfb-c" onclick="closeCf()">Cancel</button><button class="cfb cfb-d" id="cfOk">Delete</button></div>
  </div>
</div>

<!-- ADD/EDIT EXPENSE -->

<div class="sheet" id="expSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="expShT">Add Expense</div><button class="sh-x" onclick="closeSheet('expSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="expBnr" style="display:none">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDT">Today</span></button>
      <div class="cal" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur">S$</div><input class="fa-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="expCat"></select></div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="pills" id="expPills">
        <div class="pill" data-t="needs" onclick="pickT(this,'needs')">🏠 Needs</div>
        <div class="pill" data-t="wants" onclick="pickT(this,'wants')">✨ Wants</div>
        <div class="pill" data-t="cult" onclick="pickT(this,'cult')">📚 Culture</div>
        <div class="pill" data-t="unex" onclick="pickT(this,'unex')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="expNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn" id="expSaveB" onclick="saveExp()">Save Expense</button>
    <button class="btn dng" id="expDelB" style="display:none" onclick="delExp()">🗑 Delete</button>
  </div>
</div>

<!-- ADD/EDIT INCOME -->

<div class="sheet" id="incSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="incShT" style="color:var(--inc)">Add Income</div><button class="sh-x" onclick="closeSheet('incSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="incBnr" style="display:none;border-color:rgba(37,107,71,.25);background:var(--inc-bg);color:var(--inc)">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDT">Today</span></button>
      <div class="cal" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur" style="color:var(--inc)">S$</div><input class="fa-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--inc)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="incCat"></select></div>
    <div class="fg"><label class="flbl">Income Type</label><select class="fse" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select></div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="incNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn inc" id="incSaveB" onclick="saveInc()">Save Income</button>
    <button class="btn dng" id="incDelB" style="display:none" onclick="delInc()">🗑 Delete</button>
  </div>
</div>

<!-- BUDGET EDIT -->

<div class="sheet" id="budgetEditSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">🎯 Set Budget</div><button class="sh-x" onclick="closeSheet('budgetEditSh')">✕</button></div>
  <div class="sh-body">
    <div class="fg" style="margin-bottom:10px">
      <label class="flbl">Month</label>
      <select class="fse" id="budMSel" onchange="renderBudgetEditBody(this.value)"></select>
    </div>
    <p style="font-size:11.5px;color:var(--t2);margin-bottom:11px;line-height:1.5">Set budget per expense category. Kakeibo totals are auto-summed from categories.</p>
    <div id="budEditBody"></div>
    <div style="margin-top:12px;padding:10px 12px;background:var(--bg2);border-radius:var(--rs);border:1px solid var(--b1)">
      <div style="font-size:9.5px;color:var(--t3);letter-spacing:.8px;text-transform:uppercase;margin-bottom:7px;font-family:var(--fm)">Kakeibo Totals (auto-summed)</div>
      <div id="budKkTotals" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"></div>
    </div>
    <button class="btn" style="margin-top:12px" onclick="saveBudget()">Save Budget</button>
  </div>
</div>

<!-- EXPENSE CATEGORIES -->

<div class="sheet" id="catSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl">Expense Categories</div><button class="sh-x" onclick="closeSheet('catSh')">✕</button></div><div class="sh-body" id="catBody"></div></div>

<!-- INCOME CATEGORIES -->

<div class="sheet" id="incCatSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl" style="color:var(--inc)">Income Categories</div><button class="sh-x" onclick="closeSheet('incCatSh')">✕</button></div><div class="sh-body" id="incCatBody"></div></div>

<!-- IMPORT -->

<div class="sheet" id="importSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">Import Statement</div><button class="sh-x" onclick="closeSheet('importSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Upload a CSV or Excel (.xlsx) bank / card statement. Map the columns, then import.</p>
    <div class="it-tog"><button class="itb exp" id="itE" onclick="setIT('expense')">💸 Expenses</button><button class="itb" id="itI" onclick="setIT('income')">💰 Income</button></div>
    <div class="uz" id="upZ" onclick="document.getElementById('stmtF').click()" ondragover="event.preventDefault();this.classList.add('hov')" ondragleave="this.classList.remove('hov')" ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div><div class="uz-t">Tap to choose file<br><span style="color:var(--t3)">or drag & drop</span></div><div class="uz-s">CSV · XLSX · DBS · OCBC · UOB formats</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="s-ttl" style="padding:0 0 8px">Map Columns</div>
      <div class="cm-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="cm-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="cm-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="cm-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto-detect)</option></select></div>
      <div class="prev-b" id="prevB">
        <div style="font-size:10.5px;font-weight:600;color:var(--t2);letter-spacing:.5px;text-transform:uppercase;margin-bottom:6px">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="p-stats"><div class="pst"><div class="pst-v" id="stR">—</div><div class="pst-l">Rows</div></div><div class="pst"><div class="pst-v" id="stT">—</div><div class="pst-l">Total S$</div></div><div class="pst"><div class="pst-v" id="stS">—</div><div class="pst-l">Skipped</div></div></div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fse" id="impDef"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- DIVIDENDS -->

<div class="sheet" id="divSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" style="color:var(--pass)">📈 Pull Dividends</div><button class="sh-x" onclick="closeSheet('divSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Paste InvestTracker dividend data (Date, Ticker, Amount per line) or upload the CSV export.</p>
    <div class="fg"><label class="flbl">Paste Data</label><textarea class="fi" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00"></textarea></div>
    <div style="text-align:center;margin:4px 0;font-size:11px;color:var(--t3)">— or —</div>
    <div class="uz" onclick="document.getElementById('divF').click()" style="padding:14px"><div class="uz-t">Upload InvestTracker CSV export</div></div>
    <div class="fg" style="margin-top:11px"><label class="flbl">Income Category</label><select class="fse" id="divCat"></select></div>
    <button class="btn" onclick="importDivs()">Import Dividends</button>
  </div>
</div>

<!-- Hidden inputs -->

<input type="file" id="stmtF" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divF"  accept=".csv,.txt"       style="display:none" onchange="handleDivF(event)"/>
<input type="file" id="backupIn" accept=".json"         style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   SERVICE WORKER — CACHE-BUSTING (inline, no external file)
   Uses channel messaging to force-refresh cached pages
═══════════════════════════════════════════════════ */
const SW_VERSION = 'kakeibo-v7.0';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    // When a new SW is found, skip waiting and reload
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          nw.postMessage({type:'SKIP_WAITING'});
        }
      });
    });
  }).catch(()=>{});
  // Reload when new SW takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!sessionStorage.getItem('sw_reloading')) {
      sessionStorage.setItem('sw_reloading','1');
      location.reload();
    }
  });
}

/* ═══════════════════════════════════════════════════
   DATA STORE  — key stays 'kakeibo_v4' to preserve user data
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EC = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'cult'},
  {id:'c11',name:'Self-Care',type:'cult'},{id:'c12',name:'Gym / Wellness',type:'cult'},
  {id:'c13',name:'Medical',type:'unex'},{id:'c14',name:'Repairs',type:'unex'},
  {id:'c15',name:'Tax',type:'unex'},
];
const DEF_IC = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BGT = {needs:2000,wants:800,cult:300,unex:500};

function loadDB() {
  try {
    const r = localStorage.getItem(SKEY);
    if (r) {
      const d = JSON.parse(r);
      // Migrate old type keys (culture→cult, unexpected→unex)
      const migrate = t => t==='culture'?'cult':t==='unexpected'?'unex':t;
      if (d.transactions) d.transactions.forEach(t=>{t.type=migrate(t.type);});
      if (d.expCats) d.expCats.forEach(c=>{c.type=migrate(c.type);});
      return d;
    }
  } catch(e) {}
  return {transactions:[],income:[],expCats:DEF_EC,incCats:DEF_IC,budgets:{...DEF_BGT},budgetsByMonth:{}};
}
function saveDB() { localStorage.setItem(SKEY, JSON.stringify(DB)); }
let DB = loadDB();
if (!DB.budgets) DB.budgets={...DEF_BGT};
if (!DB.budgetsByMonth) DB.budgetsByMonth={};
if (!DB.expCats) DB.expCats=DEF_EC;
if (!DB.incCats) DB.incCats=DEF_IC;

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calSt={};
let expKT='', editEId=null, editIId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];
let acMode='month';

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const N2 = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fS  = n => 'S$ '+N2(Math.abs(n));
const mk  = d => d.slice(0,7);
const yr  = d => d.slice(0,4);
const mlbl= k => { const [y,m]=k.split('-'); return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'}); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const EC  = id => DB.expCats.find(c=>c.id===id)||null;
const IC  = id => DB.incCats.find(c=>c.id===id)||null;
const KI  = {needs:'🏠',wants:'✨',cult:'📚',unex:'⚡'};
const KC  = {needs:'#3d6b5f',wants:'#a0521a',cult:'#5f4a8f',unex:'#8a6a18'};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dstr= d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pDS = s => { const [y,m,d]=s.split('-'); return new Date(+y,+m-1,+d); };
const fDD = d => d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function allMonths() {
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  const n=new Date(); s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);
  return [...s].sort().reverse();
}
function allYears() {
  const s=new Set(allMonths().map(m=>yr(m)));
  return [...s].sort().reverse();
}
function monthsForYear(y) {
  return allMonths().filter(m=>m.startsWith(y));
}
function ensureSel() {
  const ms=allMonths();
  if (!selMonth||!ms.includes(selMonth)) {
    const n=new Date(); const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function ytdMs() { const y=new Date().getFullYear().toString(); return allMonths().filter(m=>m.startsWith(y)); }
function ytdE() { return DB.transactions.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0); }
function ytdI() { return DB.income.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0); }

function getBudget(monthKey) {
  const bm=DB.budgetsByMonth&&DB.budgetsByMonth[monthKey];
  if(bm){const{_cats,...clean}=bm; return clean;} // strip per-cat data
  return DB.budgets||DEF_BGT;
}

/* ── Year/Month dropdown builder ── */
function buildYMSels(yearId, monthId, defaultMonth, onchange) {
  const yrs=allYears();
  const ySel=document.getElementById(yearId);
  const mSel=document.getElementById(monthId);
  if (!ySel||!mSel) return;
  const curY=defaultMonth?yr(defaultMonth):yrs[0];
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function rebuildMonths() {
    const y=ySel.value;
    const ms=monthsForYear(y);
    const curM=defaultMonth&&mk(defaultMonth).startsWith(y)?mk(defaultMonth):ms[0]||`${y}-01`;
    mSel.innerHTML=ms.length?ms.map(m=>`<option value="${m}"${m===curM?' selected':''}>${mlbl(m)}</option>`).join(''):`<option value="${y}-01">No data</option>`;
    if(onchange) onchange();
  }
  ySel.onchange=()=>{rebuildMonths();};
  mSel.onchange=()=>{if(onchange)onchange();};
  rebuildMonths();
}
function getSelMonth(yearId, monthId) {
  const mSel=document.getElementById(monthId);
  return mSel?mSel.value:selMonth;
}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t) {
  activeTab=t;
  document.querySelectorAll('.ti').forEach(el=>el.classList.remove('on'));
  document.getElementById('tab-'+t).classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('pg-'+t).classList.add('on');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--inc)';fab.style.boxShadow='0 5px 18px rgba(37,107,71,.35)';}
    else{fab.style.background='var(--acc)';fab.style.boxShadow='0 5px 18px rgba(160,82,26,.38)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIId=null;openSheet('incSh');}
  else{editEId=null;openSheet('expSh');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureSel();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'Today';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics') renderAnalytics();
  if(activeTab==='income')    renderIncome();
}
function goToday(){
  const n=new Date(); selMonth=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  renderAll();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=allMonths(); ensureSel();
  ['mScroll','iMScroll'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
    // Scroll active chip into view
    const active=el.querySelector('.mchip.on');
    if(active) setTimeout(()=>active.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),50);
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureSel();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;
  document.getElementById('hLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('hNet');
  hn.textContent=(net<0?'−':'')+fS(net);
  hn.className='h-net '+(net>=0?'pos':'neg');
  document.getElementById('hInc').textContent=N2(totI);
  document.getElementById('hExp').textContent=N2(totE);
  document.getElementById('hYTD').textContent=N2(ytdI()-ytdE());
  document.getElementById('hYTDE').textContent=N2(ytdE());
  ['needs','wants','cult','unex'].forEach(t=>{
    const its=txns.filter(x=>{const c=EC(x.catId);return c&&c.type===t;});
    const sum=its.reduce((s,i)=>s+i.amount,0);
    const map={needs:'N',wants:'W',cult:'C',unex:'U'};
    document.getElementById('kk'+map[t]).textContent=N2(sum);
    document.getElementById('kk'+map[t]+'c').textContent=its.length+' item'+(its.length!==1?'s':'');
  });
  renderTxList('txList',txns,false);
}

/* ── Generic transaction list renderer ── */
function renderTxList(cid, txns, isInc) {
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  // Group by date
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    const dlbl=d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short'});
    g.innerHTML=`<div class="tx-grp-hdr">${dlbl}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml,kcls;
      if(isInc){
        const cat=IC(tx.catId); type='income'; ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active Income':'Passive Income');
        amtHtml=`+${N2(tx.amount)}`;kcls='income';
      }else{
        const cat=EC(tx.catId); kcls=cat?cat.type:'needs';
        ico=KI[kcls]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(kcls==='needs'?'Needs':kcls==='wants'?'Wants':kcls==='cult'?'Culture':'Unexpected');
        amtHtml=`−${N2(tx.amount)}`;
      }
      const did=isInc?`i-${tx.id}`:`e-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-row ${kcls}" id="${did}"
             ontouchstart="swS(event,'${did}')" ontouchmove="swM(event,'${did}')" ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amt">${amtHtml}</div>
          </div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureSel();
  // Init year/month selects if not done
  buildYMSels('bYearSel','bMonthSel',selMonth,()=>{
    const m=getSelMonth('bYearSel','bMonthSel');
    renderBvsaTable(m); renderBvaChart(m);
  });
  const m=getSelMonth('bYearSel','bMonthSel')||selMonth;
  renderBvsaTable(m);
  renderBvaChart(m);
}

function renderBvsaTable(monthKey){
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const types=['needs','wants','cult','unex'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'};
  let totB=0,totA=0;
  const tbody=document.getElementById('bvsaBody'); tbody.innerHTML='';
  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgt[type])||0;
    const dev=act-bv; const pct=bv>0?(dev/bv*100):null;
    totB+=bv; totA+=act;
    const cls=dev>0?'ov':dev<0?'un':'ze';
    const sign=dev>=0?'+':'−';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="kk-name"><div class="kk-dot" style="background:${KC[type]}"></div>${labels[type]}</div></td>
      <td>${bv>0?N2(bv):'—'}</td>
      <td style="color:${act>bv&&bv>0?'var(--over)':'inherit'}">${N2(act)}</td>
      <td><div class="dv ${cls}">
        <span class="dv-a">${bv>0?sign+N2(Math.abs(dev)):'—'}</span>
        <span class="dv-p">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });
  const tdev=totA-totB; const tpct=totB>0?(tdev/totB*100):null;
  const tcls=tdev>0?'ov':tdev<0?'un':'ze';
  const tr=document.createElement('tr'); tr.className='tot';
  tr.innerHTML=`<td>Total</td><td>${totB>0?N2(totB):'—'}</td><td style="color:${tdev>0?'var(--over)':'inherit'}">${N2(totA)}</td>
    <td><div class="dv ${tcls}"><span class="dv-a">${totB>0?(tdev>=0?'+':'−')+N2(Math.abs(tdev)):'—'}</span><span class="dv-p">${tpct!==null?(tpct>=0?'+':'')+tpct.toFixed(2)+'%':'—'}</span></div></td>`;
  tbody.appendChild(tr);
}

function renderBvaChart(monthKey){
  const svg=document.getElementById('bvaSvg');
  const lg=document.getElementById('bvaLg');
  if(!svg||!lg)return;
  const types=['needs','wants','cult','unex'];
  const labels={needs:'Needs',wants:'Wants',cult:'Culture',unex:'Unexpect.'};
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const acts=types.map(t=>txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===t;}).reduce((s,x)=>s+x.amount,0));
  const bgts=types.map(t=>parseFloat(bgt[t])||0);
  const maxV=Math.max(...acts,...bgts,1);
  const W=310,H=150,PAD={t:10,r:8,b:30,l:40};
  const iW=W-PAD.l-PAD.r,iH=H-PAD.t-PAD.b;
  const gW=iW/types.length, bW=gW*.5;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';
  [0,.25,.5,.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.12)" stroke-width=".6"/>`;
    const lv=maxV*p; const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${(parseFloat(yv)+3.5).toFixed(1)}" text-anchor="end" font-size="7.5" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".7"/>`;
  types.forEach((t,i)=>{
    const bx=PAD.l+i*gW+gW/2;
    const act=acts[i],bv=bgts[i];
    const aH=Math.max(act/maxV*iH,act>0?2:0);
    const barX=(bx-bW/2).toFixed(1), barY=(PAD.t+iH-aH).toFixed(1);
    s+=`<rect x="${barX}" y="${barY}" width="${bW.toFixed(1)}" height="${aH.toFixed(1)}" rx="3" fill="${KC[t]}" opacity=".82"/>`;
    if(aH>14) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)+aH-4).toFixed(1)}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)-2).toFixed(1)}" text-anchor="middle" font-size="7" fill="${KC[t]}" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    if(bv>0){
      const ly=(PAD.t+iH-bv/maxV*iH).toFixed(1);
      const lx1=(bx-gW*.44).toFixed(1),lx2=(bx+gW*.44).toFixed(1);
      s+=`<line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${KC[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${ly}" r="2.5" fill="${KC[t]}"/>`;
    }
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t]}</text>`;
  });
  svg.innerHTML=s;
  lg.innerHTML=`<div class="clg-item"><div class="clg-bar" style="background:rgba(107,90,68,.6)"></div>Actual</div><div class="clg-item"><div class="clg-line" style="color:rgba(107,90,68,.5)"></div>Budget</div>`+
    types.map(t=>`<div class="clg-item"><div class="clg-bar" style="background:${KC[t]};opacity:.8"></div>${labels[t]}</div>`).join('');
}

/* ── Budget edit ── */
function openBudgetEdit(){
  const msel=document.getElementById('budMSel');
  const ms=allMonths(); ensureSel();
  // Include next 3 months
  const lastMs=ms[0]||selMonth; const [ly,lm]=lastMs.split('-').map(Number);
  const future=[];
  for(let i=1;i<=3;i++){let m=lm+i,y=ly;if(m>12){m-=12;y++;}future.unshift(`${y}-${String(m).padStart(2,'0')}`);}
  const all=[...future,...ms];
  msel.innerHTML=all.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}
function renderBudgetEditBody(mKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[mKey]||{};
  const catBgts=existing._cats||{};
  const body=document.getElementById('budEditBody');
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  let html='';
  ['needs','wants','cult','unex'].forEach(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sumV=cats.reduce((s,cc)=>s+(parseFloat(catBgts[cc.id])||0),0);
    html+=`<div class="bd-kk-hdr"><div class="bd-kk-dot" style="background:${kkMeta[t].c}"></div><div class="bd-kk-ttl">${kkMeta[t].lbl}</div><div class="bd-kk-sum" id="kksum_${t}">S$ ${N2(sumV)}</div></div>`;
    cats.forEach(cat=>{
      html+=`<div class="bd-cat-row"><div class="bd-cat-name">${esc(cat.name)}</div><input class="bd-cat-inp" id="bc_${cat.id}" type="number" inputmode="decimal" value="${catBgts[cat.id]||''}" placeholder="0.00" oninput="recalcKkSum('${t}')"/></div>`;
    });
    if(!cats.length) html+=`<div style="padding:4px 0 4px 15px;font-size:11px;color:var(--t3)">No categories yet</div>`;
  });
  body.innerHTML=html;
  updateBudgetKkTotals();
}

function recalcKkSum(t){
  const cats=DB.expCats.filter(cc=>cc.type===t);
  const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
  const el=document.getElementById('kksum_'+t); if(el)el.textContent='S$ '+N2(sum);
  updateBudgetKkTotals();
}
function updateBudgetKkTotals(){
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  const container=document.getElementById('budKkTotals'); if(!container)return;
  container.innerHTML=['needs','wants','cult','unex'].map(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
    return`<div class="kk-tot-card"><div class="kk-tot-lbl" style="color:${kkMeta[t].c}">${kkMeta[t].lbl}</div><div class="kk-tot-val">${N2(sum)}</div></div>`;
  }).join('');
}


function saveBudget(){
  const msel=document.getElementById('budMSel');
  const mKey=msel?msel.value:selMonth;
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const catBgts={};
  DB.expCats.forEach(cat=>{
    const el=document.getElementById('bc_'+cat.id);
    if(el) catBgts[cat.id]=parseFloat(el.value)||0;
  });
  const kkTotals={};
  ['needs','wants','cult','unex'].forEach(t=>{
    kkTotals[t]=DB.expCats.filter(cc=>cc.type===t).reduce((s,cc)=>s+(catBgts[cc.id]||0),0);
  });
  DB.budgetsByMonth[mKey]={...kkTotals,_cats:catBgts};
  DB.budgets={...kkTotals};
  saveDB(); closeSheet('budgetEditSh');
  renderBudget(); toast('✓ Budget saved for '+mlbl(mKey),'ok');
}


/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
function renderAnalytics(){
  buildAcSelectors();
  updateAcCharts();
  buildNtYearSel();
  renderNetTable();
}

function setAcMode(m){
  acMode=m;
  document.getElementById('acBtnM').classList.toggle('on',m==='month');
  document.getElementById('acBtnA').classList.toggle('on',m==='accum');
  updateAcCharts();
}

function buildAcSelectors(){
  const yrs=allYears(); ensureSel();
  const curY=yr(selMonth), curM=selMonth;
  const ySel=document.getElementById('acYear');
  const mSel=document.getElementById('acMon');
  if(!ySel||!mSel)return;
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function fillMons(){
    const y2=ySel.value, ms2=monthsForYear(y2);
    const prev=mSel.value;
    mSel.innerHTML=ms2.map(m=>`<option value="${m}"${m===(prev||curM)?' selected':''}>${mlbl(m)}</option>`).join('')||`<option value="${y2}-01">No data</option>`;
    mSel.onchange=()=>updateAcCharts();
  }
  ySel.onchange=()=>{fillMons();updateAcCharts();};
  fillMons();
}


function getAcMonth(){ return document.getElementById('acMon')?.value||selMonth; }

function getAcData(){
  const m=getAcMonth();
  const selY=yr(m);
  if(acMode==='month'){
    return{txns:DB.transactions.filter(t=>mk(t.date)===m),incs:DB.income.filter(t=>mk(t.date)===m),lbl:mlbl(m)};
  }
  // Accumulated: Jan of selected year → selected month
  const lo=`${selY}-01`, hi=m;
  return{
    txns:DB.transactions.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    incs:DB.income.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    lbl:`Jan ${selY} → ${mlbl(m)}`
  };
}


function updateAcCharts(){
  const {txns,incs,lbl}=getAcData();
  const lblRow=document.getElementById('acLblRow');
  if(lblRow) lblRow.textContent=acMode==='month'?`Monthly: ${lbl}`:`Accumulated: ${lbl}`;
  const tE=txns.reduce((s,t)=>s+t.amount,0);
  const tI=incs.reduce((s,i)=>s+i.amount,0);
  const net=tI-tE;
  document.getElementById('acInc').textContent=N2(tI);
  document.getElementById('acExp').textContent=N2(tE);
  const nEl=document.getElementById('acNet');
  nEl.textContent=(net<0?'−':'')+N2(Math.abs(net));
  nEl.className='ac-sv '+(net>=0?'pos':'neg');
  const kk={needs:{v:0,n:'🏠 Needs',c:'#3d6b5f'},wants:{v:0,n:'✨ Wants',c:'#a0521a'},cult:{v:0,n:'📚 Culture',c:'#5f4a8f'},unex:{v:0,n:'⚡ Unexpected',c:'#8a6a18'}};
  txns.forEach(t=>{const cc=EC(t.catId);if(cc&&kk[cc.type])kk[cc.type].v+=t.amount;});
  const ePie=Object.values(kk).filter(d=>d.v>0).map(d=>({name:d.n,value:d.v,color:d.c}));
  drawPie('ePieSvg','ePieLgnd','ePieCtr',ePie,fS(tE),'Expenses');
  const iCats={},ICLRS=['#256b47','#185880','#5a6e1e','#5a3a7a','#6e3a1a','#1a5e6e'];
  incs.forEach(i=>{const cc=IC(i.catId);const n=cc?cc.name:'Other';if(!iCats[n])iCats[n]=0;iCats[n]+=i.amount;});
  const iPie=Object.entries(iCats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:ICLRS[i%ICLRS.length]}));
  drawPie('iPieSvg','iPieLgnd','iPieCtr',iPie,fS(tI),'Income');
  renderCatBarsFromData(txns);
}


function drawPie(svgId,lgndId,ctrId,data,centerAmt,centerLbl){
  const svg=document.getElementById(svgId),lg=document.getElementById(lgndId),ct=document.getElementById(ctrId);
  if(!svg||!lg||!ct)return;
  svg.innerHTML='';lg.innerHTML='';
  ct.innerHTML=`<div class="pie-ca">${centerAmt}</div><div class="pie-cl">${centerLbl}</div>`;
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    svg.innerHTML='<circle cx="55" cy="55" r="42" fill="none" stroke="rgba(139,118,90,.15)" stroke-width="14"/>';
    lg.innerHTML='<div style="color:var(--t3);font-size:11px;padding:4px">No data</div>'; return;
  }
  const cx=55,cy=55,r=42,sw=14,circ=2*Math.PI*r;
  let off=0;
  data.forEach(d=>{
    const pct=d.value/total, dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-off*circ).toFixed(3));
    svg.appendChild(c); off+=pct;
  });
  const h=document.createElementNS('http://www.w3.org/2000/svg','circle');
  h.setAttribute('cx',cx);h.setAttribute('cy',cy);h.setAttribute('r',r-sw/2-3);h.setAttribute('fill','var(--card)');
  svg.appendChild(h);
  lg.innerHTML=data.map(d=>`
    <div class="pie-lr">
      <div class="pie-ld" style="background:${d.color}"></div>
      <div class="pie-ln">${esc(d.name)}</div>
      <div class="pie-la">${N2(d.value)}</div>
      <div class="pie-lp">&nbsp;${(d.value/total*100).toFixed(1)}%</div>
    </div>`).join('');
}

function buildNtYearSel(){
  const yrs=allYears(); ensureSel();
  const sel=document.getElementById('ntYearSel'); if(!sel)return;
  const curY=yr(selMonth);
  if(!sel.innerHTML||sel.innerHTML.indexOf(curY)===-1){
    sel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  }
  sel.onchange=renderNetTable;
}

function renderNetTable(){
  const ntYSel=document.getElementById('ntYearSel');
  const y=ntYSel?ntYSel.value:(new Date().getFullYear().toString());
  const ms=monthsForYear(y);
  const tbody=document.getElementById('ntBody'); if(!tbody)return;
  tbody.innerHTML='';
  // Show all months in this year that have data, plus current month
  const dataMs=new Set(ms);
  const curMo=selMonth.startsWith(y)?selMonth:null;
  if(curMo) dataMs.add(curMo);
  const displayMs=[...dataMs].sort();
  displayMs.forEach(m=>{
    const exp=DB.transactions.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const inc=DB.income.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const net=inc-exp;
    const pct=inc>0?(exp/inc*100):null;
    const pctStr=pct!==null?pct.toFixed(2)+'%':'—';
    const pctCls=pct!==null?(pct>100?'neg':pct<85?'pos':''):'' ;
    const tr=document.createElement('tr');
    if(m===selMonth) tr.className='hi';
    tr.innerHTML=`<td>${mlbl(m)}</td><td class="pos">${N2(inc)}</td><td class="${exp>0?'neg':''}">${N2(exp)}</td><td class="${net>=0?'pos':'neg'}">${net<0?'−':''}${N2(Math.abs(net))}</td><td class="${pctCls}">${pctStr}</td>`;
    tbody.appendChild(tr);
  });
  const yExp=DB.transactions.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yInc=DB.income.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yNet=yInc-yExp;
  const yPct=yInc>0?(yExp/yInc*100):null;
  const fr=document.getElementById('ntFoot'); if(fr){
    fr.innerHTML=`<td><strong>${y} Total</strong></td><td class="pos"><strong>${N2(yInc)}</strong></td><td class="neg"><strong>${N2(yExp)}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td><td class="${yPct!==null&&yPct>100?'neg':'pos'}"><strong>${yPct!==null?yPct.toFixed(2)+'%':'—'}</strong></td>`;
  }
}


function renderCatBarsFromData(txns){
  const cats={};
  (txns||[]).forEach(t=>{const c2=EC(t.catId);const n=c2?c2.name:'Other';cats[n]=(cats[n]||0)+t.amount;});
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const max=sorted.length?sorted[0][1]:1;
  const total=sorted.reduce((s,[,v])=>s+v,0);
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data for this period</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>{
    const pct=total>0?(v/total*100).toFixed(1):'0.0';
    return`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}<span style="color:var(--t3);font-size:9.5px;margin-left:3px">${pct}%</span></div></div>`;
  }).join('');
}
function renderCatBars(){renderCatBarsFromData(getAcData().txns);}
/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncome(){
  ensureSel();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('iLbl').textContent=mlbl(selMonth);
  document.getElementById('hIncT').textContent=fS(tot);
  document.getElementById('hAct').textContent=N2(act);
  document.getElementById('hPas').textContent=N2(pas);
  document.getElementById('hIYTD').textContent=N2(ytdI());
  document.getElementById('hINYTD').textContent=N2(ytdI()-ytdE());
  const cats={};
  items.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No income data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--inc)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calSt[id]={y:date.getFullYear(),m:date.getMonth(),sel:date,cb};drawCal(id);}
function drawCal(id){
  const s=calSt[id]; if(!s)return;
  const el=document.getElementById(id); if(!el)return;
  const {y,m,sel}=s;
  const fd=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  const today=new Date();
  const ml=new Date(y,m).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-h"><button class="cal-nv" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nv" onclick="calNv('${id}',1)">›</button></div><div class="cal-g">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d emp"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===y&&sel.getMonth()===m&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' tod':''}${iS?' sel':''}" onclick="calPk('${id}',${y},${m},${d})">${d}</div>`;
  }
  h+='</div>'; el.innerHTML=h;
}
function calNv(id,d){const s=calSt[id];s.m+=d;if(s.m<0){s.m=11;s.y--;}if(s.m>11){s.m=0;s.y++;}drawCal(id);}
function calPk(id,y,m,d){const s=calSt[id];s.sel=new Date(y,m,d);s.cb(s.sel);drawCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSh')    prepExp();
  if(id==='incSh')    prepInc();
  if(id==='catSh')    renderCatSh();
  if(id==='incCatSh') renderIncCatSh();
  if(id==='budgetEditSh') openBudgetEdit();
  if(id==='divSh')    prepDivSh();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  if(!document.querySelectorAll('.sheet.on').length) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense sheet ── */
function prepExp(){
  const isE=editEId!==null;
  document.getElementById('expShT').textContent=isE?'Edit Expense':'Add Expense';
  document.getElementById('expSaveB').textContent=isE?'Update Expense':'Save Expense';
  document.getElementById('expBnr').style.display=isE?'':'none';
  document.getElementById('expDelB').style.display=isE?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KI[c.type]||''} ${c.name}</option>`;});
  sel.onchange=()=>{const c=EC(sel.value);if(c)setType(c.type);};
  if(isE){
    const tx=DB.transactions.find(t=>t.id===editEId); if(!tx)return;
    expDate=pDS(tx.date);
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId; setType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on')); expKT='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDT').textContent=fDD(d);});
}
function setType(t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKT=t;}
function pickT(el,t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKT=t;}

/* ── Income sheet ── */
function prepInc(){
  const isE=editIId!==null;
  document.getElementById('incShT').textContent=isE?'Edit Income':'Add Income';
  document.getElementById('incSaveB').textContent=isE?'Update Income':'Save Income';
  document.getElementById('incBnr').style.display=isE?'':'none';
  document.getElementById('incDelB').style.display=isE?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isE){
    const item=DB.income.find(i=>i.id===editIId); if(!item)return;
    incDate=pDS(item.date);
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value=''; document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDT').textContent=fDD(d);});
}

/* ── Edit tap ── */
function editExp(id){
  const el=document.getElementById('e-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editEId=id; openSheet('expSh');
}
function editInc(id){
  const el=document.getElementById('i-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIId=id; openSheet('incSh');
}

/* ── Save ── */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  const cat=EC(catId); const type=cat?cat.type:(expKT||'needs');
  if(editEId){
    const i=DB.transactions.findIndex(t=>t.id===editEId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    toast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate)); toast('✓ Expense saved','ok');
  }
  saveDB(); closeSheet('expSh'); renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  if(editIId){
    const i=DB.income.findIndex(x=>x.id===editIId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    toast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate)); toast('✓ Income saved','ok');
  }
  saveDB(); closeSheet('incSh'); renderAll();
}
function delExp(){showCf('Delete expense?','This entry will be removed permanently.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editEId);saveDB();closeSheet('expSh');renderAll();toast('Deleted','ok');});}
function delInc(){showCf('Delete income?','This entry will be removed permanently.',()=>{DB.income=DB.income.filter(i=>i.id!==editIId);saveDB();closeSheet('incSh');renderAll();toast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE TO DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,scx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;scx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault(); scx=e.touches[0].clientX;
  const sh=sx-scx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,80)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-scx; const el=document.getElementById(id);
  if(dx>65){
    if(el)el.style.transform='translateX(-80px)';
    const rid=id.replace(/^(e-|i-)/,'');
    showCf('Delete entry?','This cannot be undone.',
      ()=>{if(isInc)DB.income=DB.income.filter(i=>i.id!==rid);else DB.transactions=DB.transactions.filter(t=>t.id!==rid);saveDB();renderAll();toast('Deleted','ok');},
      ()=>{if(el)el.style.transform='';}
    );
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showCf(t,s,ok,cx){_cfOk=ok;_cfCx=cx||null;document.getElementById('cfT').textContent=t;document.getElementById('cfS').textContent=s;document.getElementById('cfDlg').classList.add('on');}
function closeCf(){document.getElementById('cfDlg').classList.remove('on');if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;}
document.getElementById('cfOk').onclick=()=>{document.getElementById('cfDlg').classList.remove('on');if(_cfOk){_cfOk();_cfOk=null;}};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
function renderCatSh(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${KC[c.type]||'#888'}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chEC('${c.id}',this.value)">
        ${['needs','wants','cult','unex'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}
      </select>
      <button class="cm-del" onclick="rmEC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="ncn" placeholder="New category…" type="text"/><select class="fse" id="nct" style="width:100px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="cult">📚 Culture</option><option value="unex">⚡ Unexpected</option></select><button class="add-b" onclick="addEC()">Add</button></div>`;
  body.innerHTML=h;
}
function chEC(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSh();}}
function rmEC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSh();renderAll();}
function addEC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){toast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSh();toast('✓ Added','ok');}

function renderIncCatSh(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--inc)':'var(--pass)';
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${clr}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t" style="color:${clr}">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chIC('${c.id}',this.value)">
        <option value="active"${c.type==='active'?' selected':''}>Active</option>
        <option value="passive"${c.type==='passive'?' selected':''}>Passive</option>
      </select>
      <button class="cm-del" onclick="rmIC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="nin" placeholder="New income category…" type="text"/><select class="fse" id="nit" style="width:95px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-b inc" onclick="addIC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIC(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSh();}}
function rmIC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSh();}
function addIC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){toast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSh();toast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   IMPORT (CSV / XLSX) — ROBUST PARSER
═══════════════════════════════════════════════════ */
function setIT(t){
  impType=t;
  document.getElementById('itE').className='itb'+(t==='expense'?' exp':'');
  document.getElementById('itI').className='itb'+(t==='income'?' inc':'');
  updImpCat();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZ').classList.remove('hov');const f=e.dataTransfer.files[0];if(f)procFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)procFile(f);e.target.value='';}
function procFile(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.csv')){const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);}
  else if(n.endsWith('.xlsx')||n.endsWith('.xls')){const r=new FileReader();r.onload=ev=>parseXLSX(ev.target.result);r.readAsArrayBuffer(f);}
  else toast('Upload CSV or Excel file','err');
}
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n'); let hi=0;
  while(hi<lines.length&&!lines[hi].trim())hi++;
  if(hi>=lines.length){toast('Empty file','err');return;}
  stmtHdrs=csvSplit(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=csvSplit(lines[i]);
    if(vals.every(v=>!v.trim()))continue;
    const row={};stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){toast('No data rows','err');return;}
  showMapper();
}
function csvSplit(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}
    else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);return res.map(s=>s.replace(/^"|"$/g,''));
}
async function parseXLSX(buf){
  toast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const sk=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const rows=parseSheetXML(zip[sk]||'',ss);
    if(!rows.length){toast('No sheet data','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){toast('No data rows','err');return;}
    showMapper();
  }catch(e){toast('Excel error — try CSV export','err');}
}
async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf),files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true),csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true),exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl,cd=bytes.slice(ds,ds+csz);
    if(comp===0)files[fn]=new TextDecoder().decode(cd);
    else if(comp===8&&typeof DecompressionStream!=='undefined'){
      try{const d=new DecompressionStream('deflate-raw');const w=d.writable.getWriter(),r=d.readable.getReader();w.write(cd);w.close();
        const ch=[];let done=false;while(!done){const{value,done:dd}=await r.read();if(dd)done=true;else ch.push(value);}
        const tot=ch.reduce((s,c)=>s+c.length,0),out=new Uint8Array(tot);let pos=0;
        ch.forEach(c=>{out.set(c,pos);pos+=c.length;});files[fn]=new TextDecoder().decode(out);}catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}
function parseSSXML(xml){if(!xml)return[];const res=[];const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(xml))!==null){const t=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));res.push(t.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));}return res;}
function parseSheetXML(xml,ss){if(!xml)return[];const rows=[];const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;while((rm=rRe.exec(xml))!==null){const cells=[];const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;while((cm=cRe.exec(rm[1]))!==null){const t=(cm[1].match(/\bt="([^"]+)/)||[])[1]||'';const v=(cm[2].match(/<v>([^<]*)<\/v>/)||[])[1]||'';const fi=(cm[2].match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';cells.push(fi||(t==='s'?ss[parseInt(v)]||'':v));}if(cells.length)rows.push(cells);}return rows;}

function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  updImpCat(); renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCat(){
  const sel=document.getElementById('impDef'); if(!sel)return;
  sel.innerHTML=(impType==='income'?DB.incCats:DB.expCats).map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}
function colV(row,sid){const idx=parseInt(document.getElementById(sid).value);return isNaN(idx)?'':String(Object.values(row)[idx]||'').trim();}

function parseAmt(s){
  if(!s)return 0; let str=String(s).trim();
  if(!str||str==='—'||str==='-')return 0;
  const neg=str.startsWith('(')||str.startsWith('-');
  str=str.replace(/[^0-9.,]/g,'');if(!str)return 0;
  const lc=str.lastIndexOf(','),ld=str.lastIndexOf('.');
  if(lc>ld)str=str.replace(/\./g,'').replace(',','.');else str=str.replace(/,/g,'');
  const n=parseFloat(str);return isNaN(n)?0:(neg?-Math.abs(n):n);
}
function parseDt(s){
  if(!s)return null; let str=String(s).trim().replace(/^"|"$/g,'');if(!str)return null;
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{const[,a,b,y]=m;const yr2=y.length===2?'20'+y:y;return`${yr2}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;}}
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{const yr2=m[3].length===2?'20'+m[3]:m[3];return`${yr2}-${mo[m[2].toLowerCase().slice(0,3)]||'01'}-${m[1].padStart(2,'0')}`;}}
  const serial=parseFloat(str);if(!isNaN(serial)&&serial>1000&&serial<100000){const d=new Date((serial-25569)*86400*1000);if(!isNaN(d.getTime()))return dstr(d);}
  const nd=new Date(str);if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}
function renderPreview(){
  document.getElementById('prevB').className='prev-b on';
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(r=>{const a=parseAmt(colV(r,'mAmt')),d=parseDt(colV(r,'mDate'));if(d&&a!==0){valid++;total+=Math.abs(a);}else skipped++;});
  document.getElementById('prevCt').textContent=`(${valid}/${parsedRows.length})`;
  document.getElementById('stR').textContent=valid;
  document.getElementById('stT').textContent=N2(total);
  document.getElementById('stS').textContent=skipped;
  document.getElementById('prevRows').innerHTML=parsedRows.slice(0,5).map(r=>{
    const d=parseDt(colV(r,'mDate'))||'?',de=colV(r,'mDesc')||'—',a=parseAmt(colV(r,'mAmt'));
    return`<div class="prev-r"><div class="prev-dt">${d}</div><div class="prev-de">${esc(de)}</div><div class="prev-am ${impType==='income'?'ia':'ea'}">${impType==='income'?'+':'−'}${N2(Math.abs(a))}</div></div>`;
  }).join('');
}

const EXP_KW=[[/grab|gojek|taxi|mrt|bus|ez.link|transport/i,'Transport'],[/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart/i,'Groceries'],[/restaurant|cafe|kopi|hawker|food|mcdonald|kfc|subway|dining/i,'Dining Out'],[/netflix|spotify|cinema|shaw|cathay|movie|entertainment/i,'Entertainment'],[/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|dental/i,'Medical'],[/insurance|prudential|aia|great.eastern/i,'Insurance'],[/book|course|education|udemy|skillsfuture/i,'Books & Edu'],[/gym|fitness|yoga|wellness|spa/i,'Gym / Wellness'],[/iras|tax/i,'Tax'],[/repair|renovation/i,'Repairs']];
const INC_KW=[[/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],[/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],[/bonus/i,'Bonus']];

function doImport(){
  const defCat=document.getElementById('impDef').value;
  let added=0,skipped=0;
  parsedRows.forEach(r=>{
    const dt=parseDt(colV(r,'mDate')),amt=parseAmt(colV(r,'mAmt')),desc=colV(r,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCat;
    if(impType==='expense'){
      for(const[re,nm] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:EC(catId)?.type||'needs',note:desc});
    }else{
      for(const[re,nm] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:IC(catId)?.type||'active',note:desc});
    }
    added++;
  });
  saveDB(); closeSheet('importSh'); renderAll();
  toast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   DIVIDENDS
═══════════════════════════════════════════════════ */
function prepDivSh(){
  const sel=document.getElementById('divCat'); sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivF(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{document.getElementById('divPaste').value=ev.target.result;};r.readAsText(f);e.target.value='';}
function importDivs(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCat').value;
  if(!raw){toast('Paste or upload data','err');return;}
  let added=0,skipped=0;
  raw.split(/\r?\n/).forEach(line=>{
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/))return;
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{if(!dt){const pd=parseDt(p);if(pd)dt=pd;}if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);if(!desc&&isNaN(parseFloat(p))&&!parseDt(p))desc=p;});
    if(!dt||!amt){skipped++;return;}
    if(DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId)){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSh');renderAll();
  toast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   BACKUP
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(u);
  toast('✓ Exported','ok');
}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);
      if(d.transactions!==undefined){
        DB=d;if(!DB.budgets)DB.budgets={...DEF_BGT};if(!DB.budgetsByMonth)DB.budgetsByMonth={};
        saveDB();renderAll();toast('✓ Backup restored','ok');
      }else toast('Invalid backup file','err');
    }catch{toast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let _tt;
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal')&&!e.target.closest('.dbtn'))
    document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
:root{
  --bg:#f5efe6;--bg2:#ede5d8;--bg3:#e3d9c8;--bg4:#d4c8b4;
  --card:#faf6f0;--card2:#f0e8da;
  --b1:rgba(139,118,90,.18);--b2:rgba(139,118,90,.32);--b3:rgba(139,118,90,.5);
  --t1:#2d2417;--t2:#6b5a44;--t3:#9c8a73;--tinv:#faf6f0;
  --needs:#3d6b5f;--needs-bg:rgba(61,107,95,.1);
  --wants:#a0521a;--wants-bg:rgba(160,82,26,.1);
  --cult:#5f4a8f;--cult-bg:rgba(95,74,143,.1);
  --unex:#8a6a18;--unex-bg:rgba(138,106,24,.1);
  --inc:#256b47;--inc-bg:rgba(37,107,71,.1);
  --pass:#185880;--pass-bg:rgba(24,88,128,.1);
  --pos:#256b47;--neg:#9b2f25;
  --acc:#a0521a;--gold:#8a6a18;
  --over:#9b2f25;--over-bg:rgba(155,47,37,.08);
  --under:#256b47;--under-bg:rgba(37,107,71,.08);
  --r:14px;--rs:9px;
  --tab:58px;--hdr:62px;
  --st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);
  --fs:'Lora',Georgia,serif;--fn:'IBM Plex Sans','Helvetica Neue',sans-serif;--fm:'IBM Plex Mono','Courier New',monospace;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:var(--fn);background:var(--bg);color:var(--t1);overflow:hidden;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;user-select:none;font-size:14px;line-height:1.5}
input,select,textarea{font-family:var(--fn)}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ── Shell ── */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}
.hdr{flex-shrink:0;height:calc(var(–hdr) + var(–st));padding-top:var(–st);background:var(–bg);border-bottom:1.5px solid var(–b2);display:flex;align-items:flex-end;padding-bottom:12px;padding-inline:18px;gap:8px;z-index:50}
.hdr-title{font-family:var(–fs);font-size:20px;font-weight:700;flex:1;color:var(–t1)}
.hdr-title em{color:var(–acc);font-style:italic}
.hdr-pill{font-family:var(–fm);font-size:10.5px;color:var(–t2);background:var(–bg3);border:1px solid var(–b2);border-radius:18px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.tabbar{flex-shrink:0;height:calc(var(–tab) + var(–sb));padding-bottom:var(–sb);background:var(–card);border-top:1.5px solid var(–b2);display:flex;align-items:stretch;z-index:50}
.ti{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding-top:6px;-webkit-tap-highlight-color:transparent}
.ti:active{opacity:.7}
.ti-ico{font-size:18px}
.ti-lbl{font-size:9.5px;font-weight:600;color:var(–t3);letter-spacing:.5px;text-transform:uppercase}
.ti.on .ti-lbl{color:var(–acc)}
.ti.on .ti-ico{transform:scale(1.1)}
.page{display:none;animation:pgIn .2s ease;padding-bottom:28px}
.page.on{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}

/* ── Sections ── */
.s{padding:13px 15px 0}
.s-ttl{font-family:var(–fs);font-size:11.5px;font-weight:600;color:var(–t3);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:9px;padding-left:2px}
.card{background:var(–card);border:1px solid var(–b1);border-radius:var(–r);overflow:hidden}

/* ── Dropdown row ── */
.dr{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.dr-lbl{font-size:11.5px;color:var(–t2);font-weight:500;flex-shrink:0}
.sel{appearance:none;-webkit-appearance:none;background:var(–card);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:12px;font-weight:500;padding:5px 26px 5px 9px;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 8px center;cursor:pointer;outline:none;flex-shrink:0}
.sel:focus{border-color:var(–acc)}
.seg{display:flex;background:var(–bg3);border:1px solid var(–b1);border-radius:7px;padding:2px;gap:2px;flex-shrink:0}
.segb{padding:5px 11px;border-radius:5px;border:none;background:none;color:var(–t2);font-size:11.5px;font-weight:500;cursor:pointer;font-family:var(–fn);transition:all .15s;white-space:nowrap}
.segb.on{background:var(–card);color:var(–t1);box-shadow:0 1px 3px rgba(0,0,0,.12)}

/* ── Hero ── */
.hero{margin:13px 15px 10px;background:var(–t1);border-radius:16px;padding:20px 18px 16px;position:relative;overflow:hidden}
.hero::after{content:’’;position:absolute;top:-35px;right:-25px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.04);pointer-events:none}
.h-eye{font-family:var(–fm);font-size:9.5px;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.h-net{font-family:var(–fs);font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1;color:#fff}
.h-net.pos{color:#7ee8a8}
.h-net.neg{color:#f09090}
.h-row{display:flex;gap:0;margin-top:13px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
.h-item{flex:1;min-width:0;padding-right:12px}
.h-item-l{font-size:9px;color:rgba(255,255,255,.4);letter-spacing:.7px;text-transform:uppercase;margin-bottom:2px;font-family:var(–fn);white-space:nowrap}
.h-item-v{font-family:var(–fm);font-size:12.5px;font-weight:500;color:#fff;white-space:nowrap}
.h-item-v.g{color:#7ee8a8}
.h-item-v.r{color:#f09090}
.h-item-v.b{color:#90c8f0}

/* ── Month scroller ── */
.mscroll{display:flex;gap:6px;padding:4px 15px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mscroll::-webkit-scrollbar{display:none}
.mchip{flex-shrink:0;padding:5px 12px;border-radius:16px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);cursor:pointer;transition:all .15s}
.mchip.on{background:var(–acc);border-color:var(–acc);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── KK summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 15px;margin-top:2px}
.kk-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:11px 12px;position:relative}
.kk-card::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.cult::before{background:var(–cult)}
.kk-card.unex::before{background:var(–unex)}
.kk-l{font-size:9.5px;color:var(–t3);letter-spacing:.6px;text-transform:uppercase;margin-bottom:4px}
.kk-v{font-family:var(–fm);font-size:16px;font-weight:500;color:var(–t1)}
.kk-s{font-size:10px;color:var(–t3);margin-top:2px}

/* ── Transaction list ── */
.tx-grp-hdr{font-size:10.5px;color:var(–t3);padding:10px 3px 4px;font-family:var(–fm);letter-spacing:.5px}
.tx-wrap{position:relative;border-radius:var(–rs);margin-bottom:5px;overflow:hidden}
.tx-del-bg{position:absolute;right:0;top:0;bottom:0;width:75px;background:rgba(155,47,37,.13);display:flex;align-items:center;justify-content:center;color:var(–neg);font-size:17px}
.tx-row{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);cursor:pointer;position:relative;overflow:hidden;transition:border-color .15s;will-change:transform}
.tx-row::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-row.needs::before{background:var(–needs)}
.tx-row.wants::before{background:var(–wants)}
.tx-row.cult::before{background:var(–cult)}
.tx-row.unex::before{background:var(–unex)}
.tx-row.income::before{background:var(–inc)}
.tx-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.tx-row.needs .tx-ico{background:var(–needs-bg)}
.tx-row.wants .tx-ico{background:var(–wants-bg)}
.tx-row.cult .tx-ico{background:var(–cult-bg)}
.tx-row.unex .tx-ico{background:var(–unex-bg)}
.tx-row.income .tx-ico{background:var(–inc-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–t1)}
.tx-sub{font-size:10.5px;color:var(–t3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-right{text-align:right;flex-shrink:0}
.tx-amt{font-family:var(–fm);font-size:13.5px;font-weight:500;color:var(–t1);white-space:nowrap}
.tx-row.income .tx-amt{color:var(–inc)}
.tx-date-sub{font-size:9.5px;color:var(–t3);margin-top:1px;font-family:var(–fm)}

/* ── FAB ── */
.fab{position:fixed;bottom:calc(var(–tab) + var(–sb) + 13px);right:calc(50% - 215px + 13px);width:52px;height:52px;border-radius:15px;background:var(–acc);border:none;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 5px 18px rgba(160,82,26,.38);display:flex;align-items:center;justify-content:center;transition:all .18s;z-index:100}
.fab:active{transform:scale(.9)}

/* ── Budget vs Actual ── */
.bvsa{width:100%;border-collapse:collapse;table-layout:fixed}
.bvsa th{padding:7px 7px;color:var(–t3);font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);text-align:right;background:var(–bg2);white-space:nowrap}
.bvsa th:first-child{text-align:left;width:30%}
.bvsa th:nth-child(2){width:17%}
.bvsa th:nth-child(3){width:17%}
.bvsa th:nth-child(4){width:36%}
.bvsa td{padding:8px 7px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;vertical-align:middle}
.bvsa td:first-child{text-align:left;font-family:var(–fn);font-size:12px;font-weight:500}
.bvsa tr:last-child td{border-bottom:none}
.bvsa .tot td{background:var(–bg2);border-top:1.5px solid var(–b2);font-weight:700;border-bottom:none}
.kk-name{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:500}
.kk-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.dv{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dv-a{font-size:11px;font-weight:600;font-family:var(–fm);white-space:nowrap}
.dv-p{font-size:9.5px;font-family:var(–fm);white-space:nowrap}
.dv.ov .dv-a,.dv.ov .dv-p{color:var(–over)}
.dv.un .dv-a,.dv.un .dv-p{color:var(–under)}
.dv.ze .dv-a,.dv.ze .dv-p{color:var(–t3)}

/* ── Budget edit ── */
.be-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–b1)}
.be-row:last-of-type{border-bottom:none}
.be-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.be-lbl{flex:1;font-size:13px;font-weight:500}
.be-inp{width:95px;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13.5px;padding:7px 9px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.be-inp:focus{border-color:var(–acc)}

/* ── Bar+Line chart ── */
.chart-lg{display:flex;gap:10px;padding:6px 2px 0;flex-wrap:wrap}
.clg-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–t2)}
.clg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.clg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}

/* ── Analytics ── */
.ac-ctrl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.ac-stat-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}
.ac-stat{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:9px 8px;text-align:center}
.ac-sl{font-size:9px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.ac-sv{font-family:var(–fm);font-size:12.5px;font-weight:600;color:var(–t1)}
.ac-sv.pos{color:var(–pos)}
.ac-sv.neg{color:var(–neg)}

/* ── Pie chart ── */
.pie-sec{display:flex;align-items:flex-start;gap:12px}
.pie-wr{position:relative;flex-shrink:0;width:110px;height:110px}
.pie-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
.pie-ca{font-family:var(–fm);font-size:10.5px;font-weight:600;color:var(–t1);line-height:1.2}
.pie-cl{font-size:8.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.pie-lgnd{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;padding-top:4px}
.pie-lr{display:flex;align-items:center;gap:5px;min-width:0}
.pie-ld{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.pie-ln{flex:1;font-size:11px;color:var(–t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-lp{font-family:var(–fm);font-size:10px;color:var(–t3);flex-shrink:0;margin-left:3px}
.pie-la{font-family:var(–fm);font-size:9.5px;color:var(–t3);flex-shrink:0}

/* ── Net table ── */
.nt{width:100%;border-collapse:collapse;font-size:11.5px}
.nt th{padding:7px 8px;color:var(–t3);font-size:9px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);background:var(–bg2);text-align:right;white-space:nowrap}
.nt th:first-child{text-align:left}
.nt td{padding:8px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;white-space:nowrap}
.nt td:first-child{text-align:left;font-family:var(–fn);font-size:11.5px;font-weight:500}
.nt tr:last-child td{border-bottom:none}
.nt .hi td{background:rgba(160,82,26,.05);font-weight:700}
.pos{color:var(–pos)}.neg{color:var(–neg)}

/* ── Bar chart ── */
.br-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.br-l{font-size:11px;width:90px;flex-shrink:0;color:var(–t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.br-tr{flex:1;height:7px;background:var(–bg3);border-radius:3px;overflow:hidden}
.br-f{height:100%;border-radius:3px;transition:width .45s cubic-bezier(.34,1.56,.64,1)}
.br-v{font-family:var(–fm);font-size:10.5px;color:var(–t2);width:58px;text-align:right;flex-shrink:0}

/* ── Overlay / Sheet ── */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);width:100%;max-width:430px;background:var(–card);border-radius:20px 20px 0 0;border:1px solid var(–b2);border-bottom:none;z-index:201;transition:transform .3s cubic-bezier(.32,.72,0,1);max-height:92vh;display:flex;flex-direction:column;padding-bottom:var(–sb)}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sh-hdl{width:32px;height:4px;background:var(–bg4);border-radius:2px;margin:10px auto 0;flex-shrink:0}
.sh-hdr{padding:14px 17px 11px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(–b1)}
.sh-ttl{font-family:var(–fs);font-size:16px;font-weight:700;color:var(–t1)}
.sh-x{width:26px;height:26px;border-radius:50%;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.sh-body{flex:1;overflow-y:auto;padding:14px 17px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:14px}
.flbl{font-size:10px;color:var(–t3);letter-spacing:.9px;text-transform:uppercase;margin-bottom:6px;display:block;font-family:var(–fm)}
.fi,.fse{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:14px;padding:10px 12px;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .18s;user-select:text;-webkit-user-select:text}
.fi:focus,.fse:focus{border-color:var(–acc)}
.fi::placeholder{color:var(–t3)}
.fse{cursor:pointer;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.fa-wr{display:flex;align-items:center;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);overflow:hidden;transition:border-color .18s}
.fa-wr:focus-within{border-color:var(–acc)}
.fa-cur{padding:10px 7px 10px 12px;font-family:var(–fm);font-size:13px;color:var(–t3);flex-shrink:0}
.fa-inp{flex:1;background:none;border:none;color:var(–t1);font-family:var(–fm);font-size:18px;font-weight:500;padding:9px 12px 9px 0;outline:none;user-select:text;-webkit-user-select:text}
.fa-inp::placeholder{color:var(–t3);font-size:18px}

/* ── Type pills ── */
.pills{display:flex;gap:6px;flex-wrap:wrap}
.pill{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;border:1.5px solid;cursor:pointer;transition:all .15s}
.pill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.pill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.pill[data-t=“cult”]{border-color:var(–cult);color:var(–cult)}
.pill[data-t=“unex”]{border-color:var(–unex);color:var(–unex)}
.pill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.pill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.pill.on[data-t=“cult”]{background:var(–cult);color:#fff}
.pill.on[data-t=“unex”]{background:var(–unex);color:#fff}

/* ── Calendar ── */
.dbtn{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13px;padding:10px 12px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:border-color .18s}
.dbtn:active{border-color:var(–acc)}
.cal{background:var(–bg2);border:1px solid var(–b2);border-radius:var(–r);padding:12px 10px;margin-top:6px;display:none;width:100%}
.cal.on{display:block}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.cal-nv{width:30px;height:30px;border-radius:7px;background:var(–bg3);border:1px solid var(–b1);color:var(–t1);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cal-nv:active{transform:scale(.88)}
.cal-my{font-family:var(–fs);font-size:14px;font-weight:700;color:var(–t1)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:31px;gap:2px}
.cal-dn{display:flex;align-items:center;justify-content:center;font-size:9.5px;color:var(–t3);letter-spacing:.3px;font-family:var(–fm);height:22px}
.cal-d{display:flex;align-items:center;justify-content:center;font-size:12.5px;border-radius:7px;cursor:pointer;transition:all .12s;color:var(–t1)}
.cal-d:not(.emp):hover{background:var(–bg4)}
.cal-d.tod{color:var(–acc);font-weight:700}
.cal-d.sel{background:var(–acc);color:#fff;font-weight:700}
.cal-d.emp{pointer-events:none}
.cal-d:active:not(.emp){transform:scale(.86)}

/* ── Buttons ── */
.btn{width:100%;padding:13px;border-radius:var(–rs);background:var(–acc);border:none;color:#fff;font-family:var(–fn);font-size:14.5px;font-weight:600;cursor:pointer;transition:all .18s;margin-top:4px}
.btn:active{transform:scale(.97);opacity:.9}
.btn.inc{background:var(–inc);color:#fff}
.btn.dng{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25);margin-top:8px}
.edit-banner{background:rgba(160,82,26,.08);border:1px solid rgba(160,82,26,.2);border-radius:var(–rs);padding:7px 10px;margin-bottom:11px;font-size:11.5px;color:var(–acc);display:flex;align-items:center;gap:6px}

/* ── Category manage ── */
.cm-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(–b1)}
.cm-r:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-n{font-size:13px;font-weight:500}
.cm-t{font-size:10.5px;color:var(–t3);margin-top:1px}
.cm-del{width:26px;height:26px;border-radius:7px;background:rgba(155,47,37,.1);border:none;color:var(–neg);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add-r{display:flex;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(–b1)}
.add-i{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:13px;padding:8px 10px;outline:none;user-select:text;-webkit-user-select:text}
.add-i:focus{border-color:var(–acc)}
.add-b{padding:8px 12px;background:var(–acc);border:none;border-radius:var(–rs);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.add-b.inc{background:var(–inc)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(–b1);transition:background .12s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.si-t{flex:1}
.si-title{font-size:13.5px;font-weight:500}
.si-sub{font-size:11px;color:var(–t3);margin-top:1px}
.si-arr{color:var(–t3);font-size:13px}

/* ── Import ── */
.it-tog{display:flex;gap:6px;margin-bottom:12px}
.itb{flex:1;padding:8px;border-radius:var(–rs);border:1.5px solid var(–b2);background:none;color:var(–t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;font-family:var(–fn)}
.itb.exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itb.inc{border-color:var(–inc);color:var(–inc);background:var(–inc-bg)}
.uz{border:2px dashed var(–b2);border-radius:var(–r);padding:22px 14px;text-align:center;cursor:pointer;transition:all .15s;margin-bottom:12px}
.uz:active,.uz.hov{border-color:var(–acc);background:rgba(160,82,26,.04)}
.uz-ico{font-size:26px;margin-bottom:7px}
.uz-t{font-size:13px;color:var(–t2);line-height:1.4}
.uz-s{font-size:11px;color:var(–t3);margin-top:4px}
.cm-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.cml{font-size:11.5px;color:var(–t2);width:80px;flex-shrink:0}
.csel{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-size:12px;padding:6px 8px;outline:none;appearance:none;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.csel:focus{border-color:var(–acc)}
.prev-b{background:var(–bg2);border:1px solid var(–b1);border-radius:var(–rs);padding:10px 12px;margin-bottom:10px;display:none}
.prev-b.on{display:block}
.prev-r{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(–b1);font-size:11px}
.prev-r:last-child{border-bottom:none}
.prev-dt{font-family:var(–fm);color:var(–t3);flex-shrink:0;width:72px;font-size:10.5px}
.prev-de{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prev-am{font-family:var(–fm);font-weight:500;flex-shrink:0}
.prev-am.ea{color:var(–wants)}
.prev-am.ia{color:var(–inc)}
.p-stats{display:flex;gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(–b1)}
.pst{flex:1;text-align:center}
.pst-v{font-family:var(–fm);font-size:14px;font-weight:600}
.pst-l{font-size:9.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.4px;margin-top:2px}

/* ── Toast ── */
.toast{position:fixed;top:calc(var(–hdr) + var(–st) + 8px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(–t1);border-radius:16px;padding:8px 17px;font-size:12px;font-weight:500;z-index:500;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap;max-width:88vw;color:var(–tinv)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–pos)}
.toast.err{background:var(–neg)}
.toast.inf{background:var(–gold)}

/* ── Confirm ── */
.cf{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .2s}
.cf.on{pointer-events:all;opacity:1}
.cf-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.cf-box{position:relative;background:var(–card);border:1px solid var(–b2);border-radius:18px 18px 0 0;width:100%;max-width:430px;padding:20px 17px calc(17px + var(–sb));transform:translateY(100%);transition:transform .25s cubic-bezier(.32,.72,0,1)}
.cf.on .cf-box{transform:translateY(0)}
.cf-t{font-family:var(–fs);font-size:15px;font-weight:700;margin-bottom:5px}
.cf-s{font-size:12.5px;color:var(–t2);line-height:1.5;margin-bottom:16px}
.cf-acts{display:flex;gap:8px}
.cfb{flex:1;padding:12px;border-radius:var(–rs);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:var(–fn)}
.cfb-c{background:var(–bg3);color:var(–t2)}
.cfb-d{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25)}

/* ── Empty ── */
.empty{text-align:center;padding:40px 16px;color:var(–t3)}
.empty-ico{font-size:34px;margin-bottom:10px}
.empty-txt{font-size:13px;line-height:1.6}
</style>

</head>
<body>
<div id="app">

<!-- HEADER -->

<div class="hdr">
  <div class="header-title hdr-title">家計簿 <em>Kakeibo</em></div>
  <div class="hdr-pill" id="hdrPill" onclick="goToday()">Today</div>
</div>

<!-- CONTENT -->

<div class="content" id="contentArea">

  <!-- ═══ JOURNAL PAGE ═══ -->

  <div class="page on" id="pg-journal">
    <div class="hero" id="heroCard">
      <div class="h-eye">Net Position · <span id="hLbl">—</span></div>
      <div class="h-net" id="hNet">S$ 0.00</div>
      <div class="h-row">
        <div class="h-item"><div class="h-item-l">Income</div><div class="h-item-v g" id="hInc">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Expenses</div><div class="h-item-v r" id="hExp">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Exp</div><div class="h-item-v r" id="hYTDE">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="mScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Kakeibo Breakdown</div>
      <div class="kk-grid">
        <div class="kk-card needs"><div class="kk-l">🏠 Needs</div><div class="kk-v" id="kkN">0.00</div><div class="kk-s" id="kkNc">0 items</div></div>
        <div class="kk-card wants"><div class="kk-l">✨ Wants</div><div class="kk-v" id="kkW">0.00</div><div class="kk-s" id="kkWc">0 items</div></div>
        <div class="kk-card cult"><div class="kk-l">📚 Culture</div><div class="kk-v" id="kkC">0.00</div><div class="kk-s" id="kkCc">0 items</div></div>
        <div class="kk-card unex"><div class="kk-l">⚡ Unexpected</div><div class="kk-v" id="kkU">0.00</div><div class="kk-s" id="kkUc">0 items</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:14px;padding-bottom:72px">
      <div class="s-ttl">Expense Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="txList"></div>
    </div>
  </div>

  <!-- ═══ BUDGET PAGE ═══ -->

  <div class="page" id="pg-budget">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Budget vs Actual</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="bYearSel"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="bMonthSel"></select>
        <div class="mchip" onclick="openSheet('budgetEditSh')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants);font-size:11px;padding:5px 10px">✏️ Set Budget</div>
      </div>
      <div class="card">
        <table class="bvsa">
          <thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Deviation</th></tr></thead>
          <tbody id="bvsaBody"></tbody>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:15px;padding-bottom:72px">
      <div class="s-ttl">Monthly Budget vs Actual</div>
      <div class="card" style="padding:13px 11px 10px">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="chart-lg" id="bvaLg"></div>
      </div>
    </div>
  </div>

  <!-- ═══ ANALYTICS PAGE ═══ -->

  <div class="page" id="pg-analytics">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Period</div>
      <div class="ac-ctrl">
        <div class="seg">
          <button class="segb on" id="acM" onclick="setAcMode('month')">Monthly</button>
          <button class="segb" id="acA" onclick="setAcMode('accum')">Accumulated</button>
        </div>
        <select class="sel" id="acY1"></select>
        <select class="sel" id="acM1"></select>
        <span id="acToLbl" style="font-size:11px;color:var(--t3);display:none">to</span>
        <select class="sel" id="acY2" style="display:none"></select>
        <select class="sel" id="acM2" style="display:none"></select>
      </div>
      <div class="ac-stat-g">
        <div class="ac-stat"><div class="ac-sl">Income</div><div class="ac-sv pos" id="acInc">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Expenses</div><div class="ac-sv neg" id="acExp">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Net</div><div class="ac-sv" id="acNet">0.00</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Expense Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="ePieSvg"></svg><div class="pie-ctr" id="ePieCtr"></div></div>
          <div class="pie-lgnd" id="ePieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Income Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="iPieSvg"></svg><div class="pie-ctr" id="iPieCtr"></div></div>
          <div class="pie-lgnd" id="iPieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Monthly Net Position</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="ntYearSel" onchange="renderNetTable()"></select>
      </div>
      <div class="card" style="overflow:auto">
        <table class="nt" id="ntTbl">
          <thead><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th><th>Cum. Net</th></tr></thead>
          <tbody id="ntBody"></tbody>
          <tfoot><tr id="ntFoot"><td colspan="5" style="padding:7px 8px;font-size:10.5px;color:var(--t3);text-align:center;font-style:italic;font-family:var(--fn)">Full year summary</td></tr></tfoot>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Spending by Category</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="cbYearSel" onchange="renderCatBars()"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="cbMonthSel" onchange="renderCatBars()"></select>
      </div>
      <div class="card" style="padding:12px 11px"><div id="catBars"></div></div>
    </div>
  </div>

  <!-- ═══ INCOME PAGE ═══ -->

  <div class="page" id="pg-income">
    <div class="hero" style="background:linear-gradient(135deg,#162a20 0%,#1a3228 100%);border-color:rgba(37,107,71,.25)">
      <div class="h-eye" style="color:rgba(126,232,168,.4)">Total Income · <span id="iLbl">—</span></div>
      <div class="h-net pos" id="hIncT">S$ 0.00</div>
      <div class="h-row" style="border-color:rgba(126,232,168,.1)">
        <div class="h-item"><div class="h-item-l">Active</div><div class="h-item-v g" id="hAct">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Passive</div><div class="h-item-v b" id="hPas">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Inc</div><div class="h-item-v g" id="hIYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hINYTD">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="iMScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Income by Category</div>
      <div class="card" style="padding:12px 11px"><div id="incBars"></div></div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Income Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="incTxList"></div>
    </div>
  </div>

  <!-- ═══ SETTINGS PAGE ═══ -->

  <div class="page" id="pg-settings">
    <div class="s"><div class="s-ttl" style="padding-top:8px">Manage</div></div>
    <div class="card" style="margin:0 15px">
      <div class="si" onclick="openSheet('catSh')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-t"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('incCatSh')"><div class="si-ico" style="background:var(--inc-bg)">💼</div><div class="si-t"><div class="si-title">Income Categories</div><div class="si-sub">Active / passive types</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('budgetEditSh')"><div class="si-ico" style="background:var(--unex-bg)">🎯</div><div class="si-t"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set per-month Kakeibo budgets</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('importSh')"><div class="si-ico" style="background:var(--cult-bg)">📂</div><div class="si-t"><div class="si-title">Import Statement</div><div class="si-sub">CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('divSh')"><div class="si-ico" style="background:var(--pass-bg)">📈</div><div class="si-t"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-t"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="document.getElementById('backupIn').click()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-t"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
    </div>
    <div class="s" style="margin-top:16px">
      <div class="s-ttl">Kakeibo Philosophy</div>
      <div class="card" style="margin:0;padding:12px 13px">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5">
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport, insurance</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment, travel</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--cult);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, wellness, personal growth</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--unex);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical, one-off costs</div></div>
        </div>
      </div>
    </div>
    <div style="text-align:center;padding:18px;font-family:var(--fs);font-style:italic;font-size:11.5px;color:var(--t3)">家計簿 · Your personal money journal · v6.0</div>
  </div>

</div><!-- /content -->

<!-- TAB BAR -->

<div class="tabbar">
  <div class="ti on" id="tab-journal" onclick="goTab('journal')"><div class="ti-ico">📔</div><div class="ti-lbl">Journal</div></div>
  <div class="ti" id="tab-budget" onclick="goTab('budget')"><div class="ti-ico">🎯</div><div class="ti-lbl">Budget</div></div>
  <div class="ti" id="tab-analytics" onclick="goTab('analytics')"><div class="ti-ico">📊</div><div class="ti-lbl">Analytics</div></div>
  <div class="ti" id="tab-income" onclick="goTab('income')"><div class="ti-ico">💰</div><div class="ti-lbl">Income</div></div>
  <div class="ti" id="tab-settings" onclick="goTab('settings')"><div class="ti-ico">⚙️</div><div class="ti-lbl">More</div></div>
</div>
</div><!-- /app -->

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<div class="toast" id="toast"></div>
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM -->

<div class="cf" id="cfDlg">
  <div class="cf-bg" onclick="closeCf()"></div>
  <div class="cf-box">
    <div class="cf-t" id="cfT">Delete entry?</div>
    <div class="cf-s" id="cfS">This action cannot be undone.</div>
    <div class="cf-acts"><button class="cfb cfb-c" onclick="closeCf()">Cancel</button><button class="cfb cfb-d" id="cfOk">Delete</button></div>
  </div>
</div>

<!-- ADD/EDIT EXPENSE -->

<div class="sheet" id="expSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="expShT">Add Expense</div><button class="sh-x" onclick="closeSheet('expSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="expBnr" style="display:none">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDT">Today</span></button>
      <div class="cal" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur">S$</div><input class="fa-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="expCat"></select></div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="pills" id="expPills">
        <div class="pill" data-t="needs" onclick="pickT(this,'needs')">🏠 Needs</div>
        <div class="pill" data-t="wants" onclick="pickT(this,'wants')">✨ Wants</div>
        <div class="pill" data-t="cult" onclick="pickT(this,'cult')">📚 Culture</div>
        <div class="pill" data-t="unex" onclick="pickT(this,'unex')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="expNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn" id="expSaveB" onclick="saveExp()">Save Expense</button>
    <button class="btn dng" id="expDelB" style="display:none" onclick="delExp()">🗑 Delete</button>
  </div>
</div>

<!-- ADD/EDIT INCOME -->

<div class="sheet" id="incSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="incShT" style="color:var(--inc)">Add Income</div><button class="sh-x" onclick="closeSheet('incSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="incBnr" style="display:none;border-color:rgba(37,107,71,.25);background:var(--inc-bg);color:var(--inc)">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDT">Today</span></button>
      <div class="cal" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur" style="color:var(--inc)">S$</div><input class="fa-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--inc)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="incCat"></select></div>
    <div class="fg"><label class="flbl">Income Type</label><select class="fse" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select></div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="incNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn inc" id="incSaveB" onclick="saveInc()">Save Income</button>
    <button class="btn dng" id="incDelB" style="display:none" onclick="delInc()">🗑 Delete</button>
  </div>
</div>

<!-- BUDGET EDIT -->

<div class="sheet" id="budgetEditSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">🎯 Set Budget</div><button class="sh-x" onclick="closeSheet('budgetEditSh')">✕</button></div>
  <div class="sh-body">
    <div class="fg" style="margin-bottom:10px">
      <label class="flbl">Month</label>
      <select class="fse" id="budMSel" onchange="renderBudgetEditBody(this.value)"></select>
    </div>
    <p style="font-size:12px;color:var(--t2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category. Saves per month independently.</p>
    <div id="budEditBody"></div>
    <button class="btn" style="margin-top:13px" onclick="saveBudget()">Save Budget</button>
  </div>
</div>

<!-- EXPENSE CATEGORIES -->

<div class="sheet" id="catSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl">Expense Categories</div><button class="sh-x" onclick="closeSheet('catSh')">✕</button></div><div class="sh-body" id="catBody"></div></div>

<!-- INCOME CATEGORIES -->

<div class="sheet" id="incCatSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl" style="color:var(--inc)">Income Categories</div><button class="sh-x" onclick="closeSheet('incCatSh')">✕</button></div><div class="sh-body" id="incCatBody"></div></div>

<!-- IMPORT -->

<div class="sheet" id="importSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">Import Statement</div><button class="sh-x" onclick="closeSheet('importSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Upload a CSV or Excel (.xlsx) bank / card statement. Map the columns, then import.</p>
    <div class="it-tog"><button class="itb exp" id="itE" onclick="setIT('expense')">💸 Expenses</button><button class="itb" id="itI" onclick="setIT('income')">💰 Income</button></div>
    <div class="uz" id="upZ" onclick="document.getElementById('stmtF').click()" ondragover="event.preventDefault();this.classList.add('hov')" ondragleave="this.classList.remove('hov')" ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div><div class="uz-t">Tap to choose file<br><span style="color:var(--t3)">or drag & drop</span></div><div class="uz-s">CSV · XLSX · DBS · OCBC · UOB formats</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="s-ttl" style="padding:0 0 8px">Map Columns</div>
      <div class="cm-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="cm-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="cm-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="cm-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto-detect)</option></select></div>
      <div class="prev-b" id="prevB">
        <div style="font-size:10.5px;font-weight:600;color:var(--t2);letter-spacing:.5px;text-transform:uppercase;margin-bottom:6px">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="p-stats"><div class="pst"><div class="pst-v" id="stR">—</div><div class="pst-l">Rows</div></div><div class="pst"><div class="pst-v" id="stT">—</div><div class="pst-l">Total S$</div></div><div class="pst"><div class="pst-v" id="stS">—</div><div class="pst-l">Skipped</div></div></div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fse" id="impDef"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- DIVIDENDS -->

<div class="sheet" id="divSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" style="color:var(--pass)">📈 Pull Dividends</div><button class="sh-x" onclick="closeSheet('divSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Paste InvestTracker dividend data (Date, Ticker, Amount per line) or upload the CSV export.</p>
    <div class="fg"><label class="flbl">Paste Data</label><textarea class="fi" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00"></textarea></div>
    <div style="text-align:center;margin:4px 0;font-size:11px;color:var(--t3)">— or —</div>
    <div class="uz" onclick="document.getElementById('divF').click()" style="padding:14px"><div class="uz-t">Upload InvestTracker CSV export</div></div>
    <div class="fg" style="margin-top:11px"><label class="flbl">Income Category</label><select class="fse" id="divCat"></select></div>
    <button class="btn" onclick="importDivs()">Import Dividends</button>
  </div>
</div>

<!-- Hidden inputs -->

<input type="file" id="stmtF" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divF"  accept=".csv,.txt"       style="display:none" onchange="handleDivF(event)"/>
<input type="file" id="backupIn" accept=".json"         style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   SERVICE WORKER — CACHE-BUSTING (inline, no external file)
   Uses channel messaging to force-refresh cached pages
═══════════════════════════════════════════════════ */
const SW_VERSION = 'kakeibo-v6.0';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    // When a new SW is found, skip waiting and reload
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          nw.postMessage({type:'SKIP_WAITING'});
        }
      });
    });
  }).catch(()=>{});
  // Reload when new SW takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!sessionStorage.getItem('sw_reloading')) {
      sessionStorage.setItem('sw_reloading','1');
      location.reload();
    }
  });
}

/* ═══════════════════════════════════════════════════
   DATA STORE  — key stays 'kakeibo_v4' to preserve user data
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EC = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'cult'},
  {id:'c11',name:'Self-Care',type:'cult'},{id:'c12',name:'Gym / Wellness',type:'cult'},
  {id:'c13',name:'Medical',type:'unex'},{id:'c14',name:'Repairs',type:'unex'},
  {id:'c15',name:'Tax',type:'unex'},
];
const DEF_IC = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BGT = {needs:2000,wants:800,cult:300,unex:500};

function loadDB() {
  try {
    const r = localStorage.getItem(SKEY);
    if (r) {
      const d = JSON.parse(r);
      // Migrate old type keys (culture→cult, unexpected→unex)
      const migrate = t => t==='culture'?'cult':t==='unexpected'?'unex':t;
      if (d.transactions) d.transactions.forEach(t=>{t.type=migrate(t.type);});
      if (d.expCats) d.expCats.forEach(c=>{c.type=migrate(c.type);});
      return d;
    }
  } catch(e) {}
  return {transactions:[],income:[],expCats:DEF_EC,incCats:DEF_IC,budgets:{...DEF_BGT},budgetsByMonth:{}};
}
function saveDB() { localStorage.setItem(SKEY, JSON.stringify(DB)); }
let DB = loadDB();
if (!DB.budgets) DB.budgets={...DEF_BGT};
if (!DB.budgetsByMonth) DB.budgetsByMonth={};
if (!DB.expCats) DB.expCats=DEF_EC;
if (!DB.incCats) DB.incCats=DEF_IC;

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calSt={};
let expKT='', editEId=null, editIId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];
let acMode='month';

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const N2 = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fS  = n => 'S$ '+N2(Math.abs(n));
const mk  = d => d.slice(0,7);
const yr  = d => d.slice(0,4);
const mlbl= k => { const [y,m]=k.split('-'); return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'}); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const EC  = id => DB.expCats.find(c=>c.id===id)||null;
const IC  = id => DB.incCats.find(c=>c.id===id)||null;
const KI  = {needs:'🏠',wants:'✨',cult:'📚',unex:'⚡'};
const KC  = {needs:'#3d6b5f',wants:'#a0521a',cult:'#5f4a8f',unex:'#8a6a18'};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dstr= d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pDS = s => { const [y,m,d]=s.split('-'); return new Date(+y,+m-1,+d); };
const fDD = d => d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function allMonths() {
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  const n=new Date(); s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);
  return [...s].sort().reverse();
}
function allYears() {
  const s=new Set(allMonths().map(m=>yr(m)));
  return [...s].sort().reverse();
}
function monthsForYear(y) {
  return allMonths().filter(m=>m.startsWith(y));
}
function ensureSel() {
  const ms=allMonths();
  if (!selMonth||!ms.includes(selMonth)) {
    const n=new Date(); const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function ytdMs() { const y=new Date().getFullYear().toString(); return allMonths().filter(m=>m.startsWith(y)); }
function ytdE() { return DB.transactions.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0); }
function ytdI() { return DB.income.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0); }

function getBudget(monthKey) {
  if (DB.budgetsByMonth&&DB.budgetsByMonth[monthKey]) return DB.budgetsByMonth[monthKey];
  return DB.budgets||DEF_BGT;
}

/* ── Year/Month dropdown builder ── */
function buildYMSels(yearId, monthId, defaultMonth, onchange) {
  const yrs=allYears();
  const ySel=document.getElementById(yearId);
  const mSel=document.getElementById(monthId);
  if (!ySel||!mSel) return;
  const curY=defaultMonth?yr(defaultMonth):yrs[0];
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function rebuildMonths() {
    const y=ySel.value;
    const ms=monthsForYear(y);
    const curM=defaultMonth&&mk(defaultMonth).startsWith(y)?mk(defaultMonth):ms[0]||`${y}-01`;
    mSel.innerHTML=ms.length?ms.map(m=>`<option value="${m}"${m===curM?' selected':''}>${mlbl(m)}</option>`).join(''):`<option value="${y}-01">No data</option>`;
    if(onchange) onchange();
  }
  ySel.onchange=()=>{rebuildMonths();};
  mSel.onchange=()=>{if(onchange)onchange();};
  rebuildMonths();
}
function getSelMonth(yearId, monthId) {
  const mSel=document.getElementById(monthId);
  return mSel?mSel.value:selMonth;
}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t) {
  activeTab=t;
  document.querySelectorAll('.ti').forEach(el=>el.classList.remove('on'));
  document.getElementById('tab-'+t).classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('pg-'+t).classList.add('on');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--inc)';fab.style.boxShadow='0 5px 18px rgba(37,107,71,.35)';}
    else{fab.style.background='var(--acc)';fab.style.boxShadow='0 5px 18px rgba(160,82,26,.38)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIId=null;openSheet('incSh');}
  else{editEId=null;openSheet('expSh');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureSel();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'Today';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics') renderAnalytics();
  if(activeTab==='income')    renderIncome();
}
function goToday(){
  const n=new Date(); selMonth=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  renderAll();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=allMonths(); ensureSel();
  ['mScroll','iMScroll'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
    // Scroll active chip into view
    const active=el.querySelector('.mchip.on');
    if(active) setTimeout(()=>active.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),50);
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureSel();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;
  document.getElementById('hLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('hNet');
  hn.textContent=(net<0?'−':'')+fS(net);
  hn.className='h-net '+(net>=0?'pos':'neg');
  document.getElementById('hInc').textContent=N2(totI);
  document.getElementById('hExp').textContent=N2(totE);
  document.getElementById('hYTD').textContent=N2(ytdI()-ytdE());
  document.getElementById('hYTDE').textContent=N2(ytdE());
  ['needs','wants','cult','unex'].forEach(t=>{
    const its=txns.filter(x=>{const c=EC(x.catId);return c&&c.type===t;});
    const sum=its.reduce((s,i)=>s+i.amount,0);
    const map={needs:'N',wants:'W',cult:'C',unex:'U'};
    document.getElementById('kk'+map[t]).textContent=N2(sum);
    document.getElementById('kk'+map[t]+'c').textContent=its.length+' item'+(its.length!==1?'s':'');
  });
  renderTxList('txList',txns,false);
}

/* ── Generic transaction list renderer ── */
function renderTxList(cid, txns, isInc) {
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  // Group by date
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    const dlbl=d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short'});
    g.innerHTML=`<div class="tx-grp-hdr">${dlbl}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml,kcls;
      if(isInc){
        const cat=IC(tx.catId); type='income'; ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active Income':'Passive Income');
        amtHtml=`+${N2(tx.amount)}`;kcls='income';
      }else{
        const cat=EC(tx.catId); kcls=cat?cat.type:'needs';
        ico=KI[kcls]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(kcls==='needs'?'Needs':kcls==='wants'?'Wants':kcls==='cult'?'Culture':'Unexpected');
        amtHtml=`−${N2(tx.amount)}`;
      }
      const did=isInc?`i-${tx.id}`:`e-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-row ${kcls}" id="${did}"
             ontouchstart="swS(event,'${did}')" ontouchmove="swM(event,'${did}')" ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amt">${amtHtml}</div>
          </div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureSel();
  // Init year/month selects if not done
  buildYMSels('bYearSel','bMonthSel',selMonth,()=>{
    const m=getSelMonth('bYearSel','bMonthSel');
    renderBvsaTable(m); renderBvaChart(m);
  });
  const m=getSelMonth('bYearSel','bMonthSel')||selMonth;
  renderBvsaTable(m);
  renderBvaChart(m);
}

function renderBvsaTable(monthKey){
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const types=['needs','wants','cult','unex'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'};
  let totB=0,totA=0;
  const tbody=document.getElementById('bvsaBody'); tbody.innerHTML='';
  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgt[type])||0;
    const dev=act-bv; const pct=bv>0?(dev/bv*100):null;
    totB+=bv; totA+=act;
    const cls=dev>0?'ov':dev<0?'un':'ze';
    const sign=dev>=0?'+':'−';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="kk-name"><div class="kk-dot" style="background:${KC[type]}"></div>${labels[type]}</div></td>
      <td>${bv>0?N2(bv):'—'}</td>
      <td style="color:${act>bv&&bv>0?'var(--over)':'inherit'}">${N2(act)}</td>
      <td><div class="dv ${cls}">
        <span class="dv-a">${bv>0?sign+N2(Math.abs(dev)):'—'}</span>
        <span class="dv-p">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });
  const tdev=totA-totB; const tpct=totB>0?(tdev/totB*100):null;
  const tcls=tdev>0?'ov':tdev<0?'un':'ze';
  const tr=document.createElement('tr'); tr.className='tot';
  tr.innerHTML=`<td>Total</td><td>${totB>0?N2(totB):'—'}</td><td style="color:${tdev>0?'var(--over)':'inherit'}">${N2(totA)}</td>
    <td><div class="dv ${tcls}"><span class="dv-a">${totB>0?(tdev>=0?'+':'−')+N2(Math.abs(tdev)):'—'}</span><span class="dv-p">${tpct!==null?(tpct>=0?'+':'')+tpct.toFixed(2)+'%':'—'}</span></div></td>`;
  tbody.appendChild(tr);
}

function renderBvaChart(monthKey){
  const svg=document.getElementById('bvaSvg');
  const lg=document.getElementById('bvaLg');
  if(!svg||!lg)return;
  const types=['needs','wants','cult','unex'];
  const labels={needs:'Needs',wants:'Wants',cult:'Culture',unex:'Unexpect.'};
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const acts=types.map(t=>txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===t;}).reduce((s,x)=>s+x.amount,0));
  const bgts=types.map(t=>parseFloat(bgt[t])||0);
  const maxV=Math.max(...acts,...bgts,1);
  const W=310,H=150,PAD={t:10,r:8,b:30,l:40};
  const iW=W-PAD.l-PAD.r,iH=H-PAD.t-PAD.b;
  const gW=iW/types.length, bW=gW*.5;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';
  [0,.25,.5,.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.12)" stroke-width=".6"/>`;
    const lv=maxV*p; const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${(parseFloat(yv)+3.5).toFixed(1)}" text-anchor="end" font-size="7.5" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".7"/>`;
  types.forEach((t,i)=>{
    const bx=PAD.l+i*gW+gW/2;
    const act=acts[i],bv=bgts[i];
    const aH=Math.max(act/maxV*iH,act>0?2:0);
    const barX=(bx-bW/2).toFixed(1), barY=(PAD.t+iH-aH).toFixed(1);
    s+=`<rect x="${barX}" y="${barY}" width="${bW.toFixed(1)}" height="${aH.toFixed(1)}" rx="3" fill="${KC[t]}" opacity=".82"/>`;
    if(aH>14) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)+aH-4).toFixed(1)}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)-2).toFixed(1)}" text-anchor="middle" font-size="7" fill="${KC[t]}" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    if(bv>0){
      const ly=(PAD.t+iH-bv/maxV*iH).toFixed(1);
      const lx1=(bx-gW*.44).toFixed(1),lx2=(bx+gW*.44).toFixed(1);
      s+=`<line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${KC[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${ly}" r="2.5" fill="${KC[t]}"/>`;
    }
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t]}</text>`;
  });
  svg.innerHTML=s;
  lg.innerHTML=`<div class="clg-item"><div class="clg-bar" style="background:rgba(107,90,68,.6)"></div>Actual</div><div class="clg-item"><div class="clg-line" style="color:rgba(107,90,68,.5)"></div>Budget</div>`+
    types.map(t=>`<div class="clg-item"><div class="clg-bar" style="background:${KC[t]};opacity:.8"></div>${labels[t]}</div>`).join('');
}

/* ── Budget edit ── */
function openBudgetEdit(){
  const msel=document.getElementById('budMSel');
  const ms=allMonths(); ensureSel();
  // Include next 3 months
  const lastMs=ms[0]||selMonth; const [ly,lm]=lastMs.split('-').map(Number);
  const future=[];
  for(let i=1;i<=3;i++){let m=lm+i,y=ly;if(m>12){m-=12;y++;}future.unshift(`${y}-${String(m).padStart(2,'0')}`);}
  const all=[...future,...ms];
  msel.innerHTML=all.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}
function renderBudgetEditBody(mKey){
  const bgt=getBudget(mKey);
  const body=document.getElementById('budEditBody');
  body.innerHTML=['needs','wants','cult','unex'].map(t=>`
    <div class="be-row">
      <div class="be-dot" style="background:${KC[t]}"></div>
      <div class="be-lbl">${{needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'}[t]}</div>
      <input class="be-inp" id="bi_${t}" type="number" inputmode="decimal" value="${bgt[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}
function saveBudget(){
  const msel=document.getElementById('budMSel');
  const mKey=msel?msel.value:selMonth;
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  DB.budgetsByMonth[mKey]={};
  ['needs','wants','cult','unex'].forEach(t=>{
    DB.budgetsByMonth[mKey][t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgets=DB.budgetsByMonth[mKey];
  saveDB(); closeSheet('budgetEditSh');
  renderBudget(); toast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
function renderAnalytics(){
  buildAcSelectors();
  updateAcCharts();
  buildYMSels('ntYearSel',null,selMonth,renderNetTable);
  // For net table we don't need a month sel - handled inside
  const ntYSel=document.getElementById('ntYearSel');
  if(ntYSel) ntYSel.onchange=renderNetTable;
  renderNetTable();
  buildYMSels('cbYearSel','cbMonthSel',selMonth,renderCatBars);
  renderCatBars();
}

function setAcMode(m){
  acMode=m;
  document.getElementById('acM').classList.toggle('on',m==='month');
  document.getElementById('acA').classList.toggle('on',m==='accum');
  ['acY2','acM2','acToLbl'].forEach(id=>{ const el=document.getElementById(id); if(el)el.style.display=m==='accum'?'':'none'; });
  updateAcCharts();
}

function buildAcSelectors(){
  const yrs=allYears(); const ms=allMonths(); ensureSel();
  const curY=yr(selMonth); const curM=selMonth;
  ['acY1','acY2'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
    el.onchange=updateAcCharts;
  });
  function fillMs(yid,mid,defM){
    const ySel=document.getElementById(yid),mSel=document.getElementById(mid); if(!ySel||!mSel)return;
    const ms2=monthsForYear(ySel.value);
    mSel.innerHTML=ms2.map(m=>`<option value="${m}"${m===defM?' selected':''}>${mlbl(m)}</option>`).join('')||`<option value="${ySel.value}-01">No data</option>`;
    mSel.onchange=updateAcCharts;
  }
  fillMs('acY1','acM1',curM);
  fillMs('acY2','acM2',ms[Math.floor(ms.length/2)]||curM);
}

function getAcData(){
  const m1=document.getElementById('acM1')?.value||selMonth;
  if(acMode==='month'){
    return {txns:DB.transactions.filter(t=>mk(t.date)===m1), incs:DB.income.filter(t=>mk(t.date)===m1), lbl:mlbl(m1)};
  }
  const m2=document.getElementById('acM2')?.value||m1;
  const [lo,hi]=[m1,m2].sort();
  return {txns:DB.transactions.filter(t=>mk(t.date)>=lo&&mk(t.date)<=hi), incs:DB.income.filter(t=>mk(t.date)>=lo&&mk(t.date)<=hi), lbl:`${mlbl(lo)} → ${mlbl(hi)}`};
}

function updateAcCharts(){
  const {txns,incs,lbl}=getAcData();
  const tE=txns.reduce((s,t)=>s+t.amount,0);
  const tI=incs.reduce((s,i)=>s+i.amount,0);
  const net=tI-tE;
  document.getElementById('acInc').textContent=N2(tI);
  document.getElementById('acExp').textContent=N2(tE);
  const nEl=document.getElementById('acNet');
  nEl.textContent=(net<0?'−':'')+N2(Math.abs(net));
  nEl.className='ac-sv '+(net>=0?'pos':'neg');
  // Expense pie by KK type
  const kk={needs:{v:0,n:'🏠 Needs',c:'#3d6b5f'},wants:{v:0,n:'✨ Wants',c:'#a0521a'},cult:{v:0,n:'📚 Culture',c:'#5f4a8f'},unex:{v:0,n:'⚡ Unexpected',c:'#8a6a18'}};
  txns.forEach(t=>{const c=EC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  const ePie=Object.values(kk).filter(d=>d.v>0).map(d=>({name:d.n,value:d.v,color:d.c}));
  drawPie('ePieSvg','ePieLgnd','ePieCtr',ePie,fS(tE),'Expenses');
  // Income pie by category
  const iCats={};
  const ICLRS=['#256b47','#185880','#5a6e1e','#5a3a7a','#6e3a1a','#1a5e6e'];
  incs.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';if(!iCats[n])iCats[n]=0;iCats[n]+=i.amount;});
  const iPie=Object.entries(iCats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:ICLRS[i%ICLRS.length]}));
  drawPie('iPieSvg','iPieLgnd','iPieCtr',iPie,fS(tI),'Income');
}

function drawPie(svgId,lgndId,ctrId,data,centerAmt,centerLbl){
  const svg=document.getElementById(svgId),lg=document.getElementById(lgndId),ct=document.getElementById(ctrId);
  if(!svg||!lg||!ct)return;
  svg.innerHTML='';lg.innerHTML='';
  ct.innerHTML=`<div class="pie-ca">${centerAmt}</div><div class="pie-cl">${centerLbl}</div>`;
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    svg.innerHTML='<circle cx="55" cy="55" r="42" fill="none" stroke="rgba(139,118,90,.15)" stroke-width="14"/>';
    lg.innerHTML='<div style="color:var(--t3);font-size:11px;padding:4px">No data</div>'; return;
  }
  const cx=55,cy=55,r=42,sw=14,circ=2*Math.PI*r;
  let off=0;
  data.forEach(d=>{
    const pct=d.value/total, dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-off*circ).toFixed(3));
    svg.appendChild(c); off+=pct;
  });
  const h=document.createElementNS('http://www.w3.org/2000/svg','circle');
  h.setAttribute('cx',cx);h.setAttribute('cy',cy);h.setAttribute('r',r-sw/2-3);h.setAttribute('fill','var(--card)');
  svg.appendChild(h);
  lg.innerHTML=data.map(d=>`
    <div class="pie-lr">
      <div class="pie-ld" style="background:${d.color}"></div>
      <div class="pie-ln">${esc(d.name)}</div>
      <div class="pie-lp">${(d.value/total*100).toFixed(1)}%</div>
      <div class="pie-la">${N2(d.value)}</div>
    </div>`).join('');
}

function renderNetTable(){
  const ntYSel=document.getElementById('ntYearSel');
  const y=ntYSel?ntYSel.value:(new Date().getFullYear().toString());
  const ms=monthsForYear(y).slice().sort(); // Jan→Dec
  const tbody=document.getElementById('ntBody'); if(!tbody)return;
  tbody.innerHTML='';
  let cumNet=0;
  ms.forEach(m=>{
    const exp=DB.transactions.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const inc=DB.income.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const net=inc-exp; cumNet+=net;
    const tr=document.createElement('tr');
    if(m===selMonth) tr.className='hi';
    tr.innerHTML=`<td>${mlbl(m)}</td><td class="pos">${N2(inc)}</td><td class="${exp?'neg':''}">${N2(exp)}</td><td class="${net>=0?'pos':'neg'}">${net<0?'−':''}${N2(Math.abs(net))}</td><td class="${cumNet>=0?'pos':'neg'}">${cumNet<0?'−':''}${N2(Math.abs(cumNet))}</td>`;
    tbody.appendChild(tr);
  });
  // Year total row
  const yExp=DB.transactions.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yInc=DB.income.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yNet=yInc-yExp;
  const fr=document.getElementById('ntFoot'); if(fr){
    fr.innerHTML=`<td><strong>${y} Total</strong></td><td class="pos"><strong>${N2(yInc)}</strong></td><td class="neg"><strong>${N2(yExp)}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td>`;
  }
}

function renderCatBars(){
  const m=getSelMonth('cbYearSel','cbMonthSel')||selMonth;
  const cats={};
  DB.transactions.filter(t=>mk(t.date)===m).forEach(t=>{
    const c=EC(t.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+t.amount;
  });
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncome(){
  ensureSel();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('iLbl').textContent=mlbl(selMonth);
  document.getElementById('hIncT').textContent=fS(tot);
  document.getElementById('hAct').textContent=N2(act);
  document.getElementById('hPas').textContent=N2(pas);
  document.getElementById('hIYTD').textContent=N2(ytdI());
  document.getElementById('hINYTD').textContent=N2(ytdI()-ytdE());
  const cats={};
  items.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No income data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--inc)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calSt[id]={y:date.getFullYear(),m:date.getMonth(),sel:date,cb};drawCal(id);}
function drawCal(id){
  const s=calSt[id]; if(!s)return;
  const el=document.getElementById(id); if(!el)return;
  const {y,m,sel}=s;
  const fd=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  const today=new Date();
  const ml=new Date(y,m).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-h"><button class="cal-nv" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nv" onclick="calNv('${id}',1)">›</button></div><div class="cal-g">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d emp"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===y&&sel.getMonth()===m&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' tod':''}${iS?' sel':''}" onclick="calPk('${id}',${y},${m},${d})">${d}</div>`;
  }
  h+='</div>'; el.innerHTML=h;
}
function calNv(id,d){const s=calSt[id];s.m+=d;if(s.m<0){s.m=11;s.y--;}if(s.m>11){s.m=0;s.y++;}drawCal(id);}
function calPk(id,y,m,d){const s=calSt[id];s.sel=new Date(y,m,d);s.cb(s.sel);drawCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSh')    prepExp();
  if(id==='incSh')    prepInc();
  if(id==='catSh')    renderCatSh();
  if(id==='incCatSh') renderIncCatSh();
  if(id==='budgetEditSh') openBudgetEdit();
  if(id==='divSh')    prepDivSh();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  if(!document.querySelectorAll('.sheet.on').length) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense sheet ── */
function prepExp(){
  const isE=editEId!==null;
  document.getElementById('expShT').textContent=isE?'Edit Expense':'Add Expense';
  document.getElementById('expSaveB').textContent=isE?'Update Expense':'Save Expense';
  document.getElementById('expBnr').style.display=isE?'':'none';
  document.getElementById('expDelB').style.display=isE?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KI[c.type]||''} ${c.name}</option>`;});
  sel.onchange=()=>{const c=EC(sel.value);if(c)setType(c.type);};
  if(isE){
    const tx=DB.transactions.find(t=>t.id===editEId); if(!tx)return;
    expDate=pDS(tx.date);
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId; setType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on')); expKT='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDT').textContent=fDD(d);});
}
function setType(t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKT=t;}
function pickT(el,t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKT=t;}

/* ── Income sheet ── */
function prepInc(){
  const isE=editIId!==null;
  document.getElementById('incShT').textContent=isE?'Edit Income':'Add Income';
  document.getElementById('incSaveB').textContent=isE?'Update Income':'Save Income';
  document.getElementById('incBnr').style.display=isE?'':'none';
  document.getElementById('incDelB').style.display=isE?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isE){
    const item=DB.income.find(i=>i.id===editIId); if(!item)return;
    incDate=pDS(item.date);
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value=''; document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDT').textContent=fDD(d);});
}

/* ── Edit tap ── */
function editExp(id){
  const el=document.getElementById('e-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editEId=id; openSheet('expSh');
}
function editInc(id){
  const el=document.getElementById('i-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIId=id; openSheet('incSh');
}

/* ── Save ── */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  const cat=EC(catId); const type=cat?cat.type:(expKT||'needs');
  if(editEId){
    const i=DB.transactions.findIndex(t=>t.id===editEId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    toast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate)); toast('✓ Expense saved','ok');
  }
  saveDB(); closeSheet('expSh'); renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  if(editIId){
    const i=DB.income.findIndex(x=>x.id===editIId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    toast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate)); toast('✓ Income saved','ok');
  }
  saveDB(); closeSheet('incSh'); renderAll();
}
function delExp(){showCf('Delete expense?','This entry will be removed permanently.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editEId);saveDB();closeSheet('expSh');renderAll();toast('Deleted','ok');});}
function delInc(){showCf('Delete income?','This entry will be removed permanently.',()=>{DB.income=DB.income.filter(i=>i.id!==editIId);saveDB();closeSheet('incSh');renderAll();toast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE TO DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,scx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;scx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault(); scx=e.touches[0].clientX;
  const sh=sx-scx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,80)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-scx; const el=document.getElementById(id);
  if(dx>65){
    if(el)el.style.transform='translateX(-80px)';
    const rid=id.replace(/^(e-|i-)/,'');
    showCf('Delete entry?','This cannot be undone.',
      ()=>{if(isInc)DB.income=DB.income.filter(i=>i.id!==rid);else DB.transactions=DB.transactions.filter(t=>t.id!==rid);saveDB();renderAll();toast('Deleted','ok');},
      ()=>{if(el)el.style.transform='';}
    );
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showCf(t,s,ok,cx){_cfOk=ok;_cfCx=cx||null;document.getElementById('cfT').textContent=t;document.getElementById('cfS').textContent=s;document.getElementById('cfDlg').classList.add('on');}
function closeCf(){document.getElementById('cfDlg').classList.remove('on');if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;}
document.getElementById('cfOk').onclick=()=>{document.getElementById('cfDlg').classList.remove('on');if(_cfOk){_cfOk();_cfOk=null;}};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
function renderCatSh(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${KC[c.type]||'#888'}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chEC('${c.id}',this.value)">
        ${['needs','wants','cult','unex'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}
      </select>
      <button class="cm-del" onclick="rmEC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="ncn" placeholder="New category…" type="text"/><select class="fse" id="nct" style="width:100px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="cult">📚 Culture</option><option value="unex">⚡ Unexpected</option></select><button class="add-b" onclick="addEC()">Add</button></div>`;
  body.innerHTML=h;
}
function chEC(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSh();}}
function rmEC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSh();renderAll();}
function addEC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){toast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSh();toast('✓ Added','ok');}

function renderIncCatSh(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--inc)':'var(--pass)';
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${clr}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t" style="color:${clr}">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chIC('${c.id}',this.value)">
        <option value="active"${c.type==='active'?' selected':''}>Active</option>
        <option value="passive"${c.type==='passive'?' selected':''}>Passive</option>
      </select>
      <button class="cm-del" onclick="rmIC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="nin" placeholder="New income category…" type="text"/><select class="fse" id="nit" style="width:95px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-b inc" onclick="addIC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIC(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSh();}}
function rmIC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSh();}
function addIC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){toast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSh();toast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   IMPORT (CSV / XLSX) — ROBUST PARSER
═══════════════════════════════════════════════════ */
function setIT(t){
  impType=t;
  document.getElementById('itE').className='itb'+(t==='expense'?' exp':'');
  document.getElementById('itI').className='itb'+(t==='income'?' inc':'');
  updImpCat();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZ').classList.remove('hov');const f=e.dataTransfer.files[0];if(f)procFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)procFile(f);e.target.value='';}
function procFile(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.csv')){const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);}
  else if(n.endsWith('.xlsx')||n.endsWith('.xls')){const r=new FileReader();r.onload=ev=>parseXLSX(ev.target.result);r.readAsArrayBuffer(f);}
  else toast('Upload CSV or Excel file','err');
}
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n'); let hi=0;
  while(hi<lines.length&&!lines[hi].trim())hi++;
  if(hi>=lines.length){toast('Empty file','err');return;}
  stmtHdrs=csvSplit(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=csvSplit(lines[i]);
    if(vals.every(v=>!v.trim()))continue;
    const row={};stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){toast('No data rows','err');return;}
  showMapper();
}
function csvSplit(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}
    else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);return res.map(s=>s.replace(/^"|"$/g,''));
}
async function parseXLSX(buf){
  toast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const sk=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const rows=parseSheetXML(zip[sk]||'',ss);
    if(!rows.length){toast('No sheet data','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){toast('No data rows','err');return;}
    showMapper();
  }catch(e){toast('Excel error — try CSV export','err');}
}
async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf),files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true),csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true),exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl,cd=bytes.slice(ds,ds+csz);
    if(comp===0)files[fn]=new TextDecoder().decode(cd);
    else if(comp===8&&typeof DecompressionStream!=='undefined'){
      try{const d=new DecompressionStream('deflate-raw');const w=d.writable.getWriter(),r=d.readable.getReader();w.write(cd);w.close();
        const ch=[];let done=false;while(!done){const{value,done:dd}=await r.read();if(dd)done=true;else ch.push(value);}
        const tot=ch.reduce((s,c)=>s+c.length,0),out=new Uint8Array(tot);let pos=0;
        ch.forEach(c=>{out.set(c,pos);pos+=c.length;});files[fn]=new TextDecoder().decode(out);}catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}
function parseSSXML(xml){if(!xml)return[];const res=[];const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(xml))!==null){const t=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));res.push(t.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));}return res;}
function parseSheetXML(xml,ss){if(!xml)return[];const rows=[];const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;while((rm=rRe.exec(xml))!==null){const cells=[];const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;while((cm=cRe.exec(rm[1]))!==null){const t=(cm[1].match(/\bt="([^"]+)/)||[])[1]||'';const v=(cm[2].match(/<v>([^<]*)<\/v>/)||[])[1]||'';const fi=(cm[2].match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';cells.push(fi||(t==='s'?ss[parseInt(v)]||'':v));}if(cells.length)rows.push(cells);}return rows;}

function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  updImpCat(); renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCat(){
  const sel=document.getElementById('impDef'); if(!sel)return;
  sel.innerHTML=(impType==='income'?DB.incCats:DB.expCats).map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}
function colV(row,sid){const idx=parseInt(document.getElementById(sid).value);return isNaN(idx)?'':String(Object.values(row)[idx]||'').trim();}

function parseAmt(s){
  if(!s)return 0; let str=String(s).trim();
  if(!str||str==='—'||str==='-')return 0;
  const neg=str.startsWith('(')||str.startsWith('-');
  str=str.replace(/[^0-9.,]/g,'');if(!str)return 0;
  const lc=str.lastIndexOf(','),ld=str.lastIndexOf('.');
  if(lc>ld)str=str.replace(/\./g,'').replace(',','.');else str=str.replace(/,/g,'');
  const n=parseFloat(str);return isNaN(n)?0:(neg?-Math.abs(n):n);
}
function parseDt(s){
  if(!s)return null; let str=String(s).trim().replace(/^"|"$/g,'');if(!str)return null;
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{const[,a,b,y]=m;const yr2=y.length===2?'20'+y:y;return`${yr2}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;}}
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{const yr2=m[3].length===2?'20'+m[3]:m[3];return`${yr2}-${mo[m[2].toLowerCase().slice(0,3)]||'01'}-${m[1].padStart(2,'0')}`;}}
  const serial=parseFloat(str);if(!isNaN(serial)&&serial>1000&&serial<100000){const d=new Date((serial-25569)*86400*1000);if(!isNaN(d.getTime()))return dstr(d);}
  const nd=new Date(str);if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}
function renderPreview(){
  document.getElementById('prevB').className='prev-b on';
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(r=>{const a=parseAmt(colV(r,'mAmt')),d=parseDt(colV(r,'mDate'));if(d&&a!==0){valid++;total+=Math.abs(a);}else skipped++;});
  document.getElementById('prevCt').textContent=`(${valid}/${parsedRows.length})`;
  document.getElementById('stR').textContent=valid;
  document.getElementById('stT').textContent=N2(total);
  document.getElementById('stS').textContent=skipped;
  document.getElementById('prevRows').innerHTML=parsedRows.slice(0,5).map(r=>{
    const d=parseDt(colV(r,'mDate'))||'?',de=colV(r,'mDesc')||'—',a=parseAmt(colV(r,'mAmt'));
    return`<div class="prev-r"><div class="prev-dt">${d}</div><div class="prev-de">${esc(de)}</div><div class="prev-am ${impType==='income'?'ia':'ea'}">${impType==='income'?'+':'−'}${N2(Math.abs(a))}</div></div>`;
  }).join('');
}

const EXP_KW=[[/grab|gojek|taxi|mrt|bus|ez.link|transport/i,'Transport'],[/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart/i,'Groceries'],[/restaurant|cafe|kopi|hawker|food|mcdonald|kfc|subway|dining/i,'Dining Out'],[/netflix|spotify|cinema|shaw|cathay|movie|entertainment/i,'Entertainment'],[/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|dental/i,'Medical'],[/insurance|prudential|aia|great.eastern/i,'Insurance'],[/book|course|education|udemy|skillsfuture/i,'Books & Edu'],[/gym|fitness|yoga|wellness|spa/i,'Gym / Wellness'],[/iras|tax/i,'Tax'],[/repair|renovation/i,'Repairs']];
const INC_KW=[[/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],[/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],[/bonus/i,'Bonus']];

function doImport(){
  const defCat=document.getElementById('impDef').value;
  let added=0,skipped=0;
  parsedRows.forEach(r=>{
    const dt=parseDt(colV(r,'mDate')),amt=parseAmt(colV(r,'mAmt')),desc=colV(r,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCat;
    if(impType==='expense'){
      for(const[re,nm] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:EC(catId)?.type||'needs',note:desc});
    }else{
      for(const[re,nm] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:IC(catId)?.type||'active',note:desc});
    }
    added++;
  });
  saveDB(); closeSheet('importSh'); renderAll();
  toast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   DIVIDENDS
═══════════════════════════════════════════════════ */
function prepDivSh(){
  const sel=document.getElementById('divCat'); sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivF(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{document.getElementById('divPaste').value=ev.target.result;};r.readAsText(f);e.target.value='';}
function importDivs(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCat').value;
  if(!raw){toast('Paste or upload data','err');return;}
  let added=0,skipped=0;
  raw.split(/\r?\n/).forEach(line=>{
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/))return;
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{if(!dt){const pd=parseDt(p);if(pd)dt=pd;}if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);if(!desc&&isNaN(parseFloat(p))&&!parseDt(p))desc=p;});
    if(!dt||!amt){skipped++;return;}
    if(DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId)){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSh');renderAll();
  toast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   BACKUP
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(u);
  toast('✓ Exported','ok');
}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);
      if(d.transactions!==undefined){
        DB=d;if(!DB.budgets)DB.budgets={...DEF_BGT};if(!DB.budgetsByMonth)DB.budgetsByMonth={};
        saveDB();renderAll();toast('✓ Backup restored','ok');
      }else toast('Invalid backup file','err');
    }catch{toast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let _tt;
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal')&&!e.target.closest('.dbtn'))
    document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
:root{
  --bg:#f5efe6;--bg2:#ede5d8;--bg3:#e3d9c8;--bg4:#d4c8b4;
  --card:#faf6f0;--card2:#f0e8da;
  --b1:rgba(139,118,90,.18);--b2:rgba(139,118,90,.32);--b3:rgba(139,118,90,.5);
  --t1:#2d2417;--t2:#6b5a44;--t3:#9c8a73;--tinv:#faf6f0;
  --needs:#3d6b5f;--needs-bg:rgba(61,107,95,.1);
  --wants:#a0521a;--wants-bg:rgba(160,82,26,.1);
  --cult:#5f4a8f;--cult-bg:rgba(95,74,143,.1);
  --unex:#8a6a18;--unex-bg:rgba(138,106,24,.1);
  --inc:#256b47;--inc-bg:rgba(37,107,71,.1);
  --pass:#185880;--pass-bg:rgba(24,88,128,.1);
  --pos:#256b47;--neg:#9b2f25;
  --acc:#a0521a;--gold:#8a6a18;
  --over:#9b2f25;--over-bg:rgba(155,47,37,.08);
  --under:#256b47;--under-bg:rgba(37,107,71,.08);
  --r:14px;--rs:9px;
  --tab:58px;--hdr:62px;
  --st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);
  --fs:'Lora',Georgia,serif;--fn:'IBM Plex Sans','Helvetica Neue',sans-serif;--fm:'IBM Plex Mono','Courier New',monospace;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:var(--fn);background:var(--bg);color:var(--t1);overflow:hidden;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;user-select:none;font-size:14px;line-height:1.5}
input,select,textarea{font-family:var(--fn)}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ── Shell ── */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}
.hdr{flex-shrink:0;height:calc(var(–hdr) + var(–st));padding-top:var(–st);background:var(–bg);border-bottom:1.5px solid var(–b2);display:flex;align-items:flex-end;padding-bottom:12px;padding-inline:18px;gap:8px;z-index:50}
.hdr-title{font-family:var(–fs);font-size:20px;font-weight:700;flex:1;color:var(–t1)}
.hdr-title em{color:var(–acc);font-style:italic}
.hdr-pill{font-family:var(–fm);font-size:10.5px;color:var(–t2);background:var(–bg3);border:1px solid var(–b2);border-radius:18px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.tabbar{flex-shrink:0;height:calc(var(–tab) + var(–sb));padding-bottom:var(–sb);background:var(–card);border-top:1.5px solid var(–b2);display:flex;align-items:stretch;z-index:50}
.ti{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding-top:6px;-webkit-tap-highlight-color:transparent}
.ti:active{opacity:.7}
.ti-ico{font-size:18px}
.ti-lbl{font-size:9.5px;font-weight:600;color:var(–t3);letter-spacing:.5px;text-transform:uppercase}
.ti.on .ti-lbl{color:var(–acc)}
.ti.on .ti-ico{transform:scale(1.1)}
.page{display:none;animation:pgIn .2s ease;padding-bottom:28px}
.page.on{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}

/* ── Sections ── */
.s{padding:13px 15px 0}
.s-ttl{font-family:var(–fs);font-size:11.5px;font-weight:600;color:var(–t3);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:9px;padding-left:2px}
.card{background:var(–card);border:1px solid var(–b1);border-radius:var(–r);overflow:hidden}

/* ── Dropdown row ── */
.dr{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.dr-lbl{font-size:11.5px;color:var(–t2);font-weight:500;flex-shrink:0}
.sel{appearance:none;-webkit-appearance:none;background:var(–card);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:12px;font-weight:500;padding:5px 26px 5px 9px;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 8px center;cursor:pointer;outline:none;flex-shrink:0}
.sel:focus{border-color:var(–acc)}
.seg{display:flex;background:var(–bg3);border:1px solid var(–b1);border-radius:7px;padding:2px;gap:2px;flex-shrink:0}
.segb{padding:5px 11px;border-radius:5px;border:none;background:none;color:var(–t2);font-size:11.5px;font-weight:500;cursor:pointer;font-family:var(–fn);transition:all .15s;white-space:nowrap}
.segb.on{background:var(–card);color:var(–t1);box-shadow:0 1px 3px rgba(0,0,0,.12)}

/* ── Hero ── */
.hero{margin:13px 15px 10px;background:var(–t1);border-radius:16px;padding:20px 18px 16px;position:relative;overflow:hidden}
.hero::after{content:’’;position:absolute;top:-35px;right:-25px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.04);pointer-events:none}
.h-eye{font-family:var(–fm);font-size:9.5px;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.h-net{font-family:var(–fs);font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1;color:#fff}
.h-net.pos{color:#7ee8a8}
.h-net.neg{color:#f09090}
.h-row{display:flex;gap:0;margin-top:13px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
.h-item{flex:1;min-width:0;padding-right:12px}
.h-item-l{font-size:9px;color:rgba(255,255,255,.4);letter-spacing:.7px;text-transform:uppercase;margin-bottom:2px;font-family:var(–fn);white-space:nowrap}
.h-item-v{font-family:var(–fm);font-size:12.5px;font-weight:500;color:#fff;white-space:nowrap}
.h-item-v.g{color:#7ee8a8}
.h-item-v.r{color:#f09090}
.h-item-v.b{color:#90c8f0}

/* ── Month scroller ── */
.mscroll{display:flex;gap:6px;padding:4px 15px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mscroll::-webkit-scrollbar{display:none}
.mchip{flex-shrink:0;padding:5px 12px;border-radius:16px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);cursor:pointer;transition:all .15s}
.mchip.on{background:var(–acc);border-color:var(–acc);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── KK summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 15px;margin-top:2px}
.kk-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:11px 12px;position:relative}
.kk-card::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.cult::before{background:var(–cult)}
.kk-card.unex::before{background:var(–unex)}
.kk-l{font-size:9.5px;color:var(–t3);letter-spacing:.6px;text-transform:uppercase;margin-bottom:4px}
.kk-v{font-family:var(–fm);font-size:16px;font-weight:500;color:var(–t1)}
.kk-s{font-size:10px;color:var(–t3);margin-top:2px}

/* ── Transaction list ── */
.tx-grp-hdr{font-size:10.5px;color:var(–t3);padding:10px 3px 4px;font-family:var(–fm);letter-spacing:.5px}
.tx-wrap{position:relative;border-radius:var(–rs);margin-bottom:5px;overflow:hidden}
.tx-del-bg{position:absolute;right:0;top:0;bottom:0;width:75px;background:rgba(155,47,37,.13);display:flex;align-items:center;justify-content:center;color:var(–neg);font-size:17px}
.tx-row{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);cursor:pointer;position:relative;overflow:hidden;transition:border-color .15s;will-change:transform}
.tx-row::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-row.needs::before{background:var(–needs)}
.tx-row.wants::before{background:var(–wants)}
.tx-row.cult::before{background:var(–cult)}
.tx-row.unex::before{background:var(–unex)}
.tx-row.income::before{background:var(–inc)}
.tx-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.tx-row.needs .tx-ico{background:var(–needs-bg)}
.tx-row.wants .tx-ico{background:var(–wants-bg)}
.tx-row.cult .tx-ico{background:var(–cult-bg)}
.tx-row.unex .tx-ico{background:var(–unex-bg)}
.tx-row.income .tx-ico{background:var(–inc-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–t1)}
.tx-sub{font-size:10.5px;color:var(–t3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-right{text-align:right;flex-shrink:0}
.tx-amt{font-family:var(–fm);font-size:13.5px;font-weight:500;color:var(–t1);white-space:nowrap}
.tx-row.income .tx-amt{color:var(–inc)}
.tx-date-sub{font-size:9.5px;color:var(–t3);margin-top:1px;font-family:var(–fm)}

/* ── FAB ── */
.fab{position:fixed;bottom:calc(var(–tab) + var(–sb) + 13px);right:calc(50% - 215px + 13px);width:52px;height:52px;border-radius:15px;background:var(–acc);border:none;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 5px 18px rgba(160,82,26,.38);display:flex;align-items:center;justify-content:center;transition:all .18s;z-index:100}
.fab:active{transform:scale(.9)}

/* ── Budget vs Actual ── */
.bvsa{width:100%;border-collapse:collapse;table-layout:fixed}
.bvsa th{padding:7px 7px;color:var(–t3);font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);text-align:right;background:var(–bg2);white-space:nowrap}
.bvsa th:first-child{text-align:left;width:30%}
.bvsa th:nth-child(2){width:17%}
.bvsa th:nth-child(3){width:17%}
.bvsa th:nth-child(4){width:36%}
.bvsa td{padding:8px 7px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;vertical-align:middle}
.bvsa td:first-child{text-align:left;font-family:var(–fn);font-size:12px;font-weight:500}
.bvsa tr:last-child td{border-bottom:none}
.bvsa .tot td{background:var(–bg2);border-top:1.5px solid var(–b2);font-weight:700;border-bottom:none}
.kk-name{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:500}
.kk-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.dv{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dv-a{font-size:11px;font-weight:600;font-family:var(–fm);white-space:nowrap}
.dv-p{font-size:9.5px;font-family:var(–fm);white-space:nowrap}
.dv.ov .dv-a,.dv.ov .dv-p{color:var(–over)}
.dv.un .dv-a,.dv.un .dv-p{color:var(–under)}
.dv.ze .dv-a,.dv.ze .dv-p{color:var(–t3)}

/* ── Budget edit ── */
.be-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–b1)}
.be-row:last-of-type{border-bottom:none}
.be-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.be-lbl{flex:1;font-size:13px;font-weight:500}
.be-inp{width:95px;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13.5px;padding:7px 9px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.be-inp:focus{border-color:var(–acc)}

/* ── Bar+Line chart ── */
.chart-lg{display:flex;gap:10px;padding:6px 2px 0;flex-wrap:wrap}
.clg-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–t2)}
.clg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.clg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}

/* ── Analytics ── */
.ac-ctrl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.ac-stat-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}
.ac-stat{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:9px 8px;text-align:center}
.ac-sl{font-size:9px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.ac-sv{font-family:var(–fm);font-size:12.5px;font-weight:600;color:var(–t1)}
.ac-sv.pos{color:var(–pos)}
.ac-sv.neg{color:var(–neg)}

/* ── Pie chart ── */
.pie-sec{display:flex;align-items:flex-start;gap:12px}
.pie-wr{position:relative;flex-shrink:0;width:110px;height:110px}
.pie-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
.pie-ca{font-family:var(–fm);font-size:10.5px;font-weight:600;color:var(–t1);line-height:1.2}
.pie-cl{font-size:8.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.pie-lgnd{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;padding-top:4px}
.pie-lr{display:flex;align-items:center;gap:5px;min-width:0}
.pie-ld{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.pie-ln{flex:1;font-size:11px;color:var(–t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-lp{font-family:var(–fm);font-size:10px;color:var(–t3);flex-shrink:0;margin-left:3px}
.pie-la{font-family:var(–fm);font-size:9.5px;color:var(–t3);flex-shrink:0}

/* ── Net table ── */
.nt{width:100%;border-collapse:collapse;font-size:11.5px}
.nt th{padding:7px 8px;color:var(–t3);font-size:9px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);background:var(–bg2);text-align:right;white-space:nowrap}
.nt th:first-child{text-align:left}
.nt td{padding:8px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;white-space:nowrap}
.nt td:first-child{text-align:left;font-family:var(–fn);font-size:11.5px;font-weight:500}
.nt tr:last-child td{border-bottom:none}
.nt .hi td{background:rgba(160,82,26,.05);font-weight:700}
.pos{color:var(–pos)}.neg{color:var(–neg)}

/* ── Bar chart ── */
.br-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.br-l{font-size:11px;width:90px;flex-shrink:0;color:var(–t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.br-tr{flex:1;height:7px;background:var(–bg3);border-radius:3px;overflow:hidden}
.br-f{height:100%;border-radius:3px;transition:width .45s cubic-bezier(.34,1.56,.64,1)}
.br-v{font-family:var(–fm);font-size:10.5px;color:var(–t2);width:58px;text-align:right;flex-shrink:0}

/* ── Overlay / Sheet ── */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);width:100%;max-width:430px;background:var(–card);border-radius:20px 20px 0 0;border:1px solid var(–b2);border-bottom:none;z-index:201;transition:transform .3s cubic-bezier(.32,.72,0,1);max-height:92vh;display:flex;flex-direction:column;padding-bottom:var(–sb)}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sh-hdl{width:32px;height:4px;background:var(–bg4);border-radius:2px;margin:10px auto 0;flex-shrink:0}
.sh-hdr{padding:14px 17px 11px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(–b1)}
.sh-ttl{font-family:var(–fs);font-size:16px;font-weight:700;color:var(–t1)}
.sh-x{width:26px;height:26px;border-radius:50%;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.sh-body{flex:1;overflow-y:auto;padding:14px 17px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:14px}
.flbl{font-size:10px;color:var(–t3);letter-spacing:.9px;text-transform:uppercase;margin-bottom:6px;display:block;font-family:var(–fm)}
.fi,.fse{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:14px;padding:10px 12px;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .18s;user-select:text;-webkit-user-select:text}
.fi:focus,.fse:focus{border-color:var(–acc)}
.fi::placeholder{color:var(–t3)}
.fse{cursor:pointer;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.fa-wr{display:flex;align-items:center;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);overflow:hidden;transition:border-color .18s}
.fa-wr:focus-within{border-color:var(–acc)}
.fa-cur{padding:10px 7px 10px 12px;font-family:var(–fm);font-size:13px;color:var(–t3);flex-shrink:0}
.fa-inp{flex:1;background:none;border:none;color:var(–t1);font-family:var(–fm);font-size:18px;font-weight:500;padding:9px 12px 9px 0;outline:none;user-select:text;-webkit-user-select:text}
.fa-inp::placeholder{color:var(–t3);font-size:18px}

/* ── Type pills ── */
.pills{display:flex;gap:6px;flex-wrap:wrap}
.pill{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;border:1.5px solid;cursor:pointer;transition:all .15s}
.pill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.pill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.pill[data-t=“cult”]{border-color:var(–cult);color:var(–cult)}
.pill[data-t=“unex”]{border-color:var(–unex);color:var(–unex)}
.pill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.pill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.pill.on[data-t=“cult”]{background:var(–cult);color:#fff}
.pill.on[data-t=“unex”]{background:var(–unex);color:#fff}

/* ── Calendar ── */
.dbtn{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13px;padding:10px 12px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:border-color .18s}
.dbtn:active{border-color:var(–acc)}
.cal{background:var(–bg2);border:1px solid var(–b2);border-radius:var(–r);padding:12px 10px;margin-top:6px;display:none;width:100%}
.cal.on{display:block}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.cal-nv{width:30px;height:30px;border-radius:7px;background:var(–bg3);border:1px solid var(–b1);color:var(–t1);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cal-nv:active{transform:scale(.88)}
.cal-my{font-family:var(–fs);font-size:14px;font-weight:700;color:var(–t1)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:31px;gap:2px}
.cal-dn{display:flex;align-items:center;justify-content:center;font-size:9.5px;color:var(–t3);letter-spacing:.3px;font-family:var(–fm);height:22px}
.cal-d{display:flex;align-items:center;justify-content:center;font-size:12.5px;border-radius:7px;cursor:pointer;transition:all .12s;color:var(–t1)}
.cal-d:not(.emp):hover{background:var(–bg4)}
.cal-d.tod{color:var(–acc);font-weight:700}
.cal-d.sel{background:var(–acc);color:#fff;font-weight:700}
.cal-d.emp{pointer-events:none}
.cal-d:active:not(.emp){transform:scale(.86)}

/* ── Buttons ── */
.btn{width:100%;padding:13px;border-radius:var(–rs);background:var(–acc);border:none;color:#fff;font-family:var(–fn);font-size:14.5px;font-weight:600;cursor:pointer;transition:all .18s;margin-top:4px}
.btn:active{transform:scale(.97);opacity:.9}
.btn.inc{background:var(–inc);color:#fff}
.btn.dng{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25);margin-top:8px}
.edit-banner{background:rgba(160,82,26,.08);border:1px solid rgba(160,82,26,.2);border-radius:var(–rs);padding:7px 10px;margin-bottom:11px;font-size:11.5px;color:var(–acc);display:flex;align-items:center;gap:6px}

/* ── Category manage ── */
.cm-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(–b1)}
.cm-r:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-n{font-size:13px;font-weight:500}
.cm-t{font-size:10.5px;color:var(–t3);margin-top:1px}
.cm-del{width:26px;height:26px;border-radius:7px;background:rgba(155,47,37,.1);border:none;color:var(–neg);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add-r{display:flex;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(–b1)}
.add-i{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:13px;padding:8px 10px;outline:none;user-select:text;-webkit-user-select:text}
.add-i:focus{border-color:var(–acc)}
.add-b{padding:8px 12px;background:var(–acc);border:none;border-radius:var(–rs);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.add-b.inc{background:var(–inc)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(–b1);transition:background .12s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.si-t{flex:1}
.si-title{font-size:13.5px;font-weight:500}
.si-sub{font-size:11px;color:var(–t3);margin-top:1px}
.si-arr{color:var(–t3);font-size:13px}

/* ── Import ── */
.it-tog{display:flex;gap:6px;margin-bottom:12px}
.itb{flex:1;padding:8px;border-radius:var(–rs);border:1.5px solid var(–b2);background:none;color:var(–t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;font-family:var(–fn)}
.itb.exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itb.inc{border-color:var(–inc);color:var(–inc);background:var(–inc-bg)}
.uz{border:2px dashed var(–b2);border-radius:var(–r);padding:22px 14px;text-align:center;cursor:pointer;transition:all .15s;margin-bottom:12px}
.uz:active,.uz.hov{border-color:var(–acc);background:rgba(160,82,26,.04)}
.uz-ico{font-size:26px;margin-bottom:7px}
.uz-t{font-size:13px;color:var(–t2);line-height:1.4}
.uz-s{font-size:11px;color:var(–t3);margin-top:4px}
.cm-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.cml{font-size:11.5px;color:var(–t2);width:80px;flex-shrink:0}
.csel{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-size:12px;padding:6px 8px;outline:none;appearance:none;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.csel:focus{border-color:var(–acc)}
.prev-b{background:var(–bg2);border:1px solid var(–b1);border-radius:var(–rs);padding:10px 12px;margin-bottom:10px;display:none}
.prev-b.on{display:block}
.prev-r{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(–b1);font-size:11px}
.prev-r:last-child{border-bottom:none}
.prev-dt{font-family:var(–fm);color:var(–t3);flex-shrink:0;width:72px;font-size:10.5px}
.prev-de{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prev-am{font-family:var(–fm);font-weight:500;flex-shrink:0}
.prev-am.ea{color:var(–wants)}
.prev-am.ia{color:var(–inc)}
.p-stats{display:flex;gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(–b1)}
.pst{flex:1;text-align:center}
.pst-v{font-family:var(–fm);font-size:14px;font-weight:600}
.pst-l{font-size:9.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.4px;margin-top:2px}

/* ── Toast ── */
.toast{position:fixed;top:calc(var(–hdr) + var(–st) + 8px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(–t1);border-radius:16px;padding:8px 17px;font-size:12px;font-weight:500;z-index:500;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap;max-width:88vw;color:var(–tinv)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–pos)}
.toast.err{background:var(–neg)}
.toast.inf{background:var(–gold)}

/* ── Confirm ── */
.cf{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .2s}
.cf.on{pointer-events:all;opacity:1}
.cf-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.cf-box{position:relative;background:var(–card);border:1px solid var(–b2);border-radius:18px 18px 0 0;width:100%;max-width:430px;padding:20px 17px calc(17px + var(–sb));transform:translateY(100%);transition:transform .25s cubic-bezier(.32,.72,0,1)}
.cf.on .cf-box{transform:translateY(0)}
.cf-t{font-family:var(–fs);font-size:15px;font-weight:700;margin-bottom:5px}
.cf-s{font-size:12.5px;color:var(–t2);line-height:1.5;margin-bottom:16px}
.cf-acts{display:flex;gap:8px}
.cfb{flex:1;padding:12px;border-radius:var(–rs);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:var(–fn)}
.cfb-c{background:var(–bg3);color:var(–t2)}
.cfb-d{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25)}

/* ── Empty ── */
.empty{text-align:center;padding:40px 16px;color:var(–t3)}
.empty-ico{font-size:34px;margin-bottom:10px}
.empty-txt{font-size:13px;line-height:1.6}
</style>

</head>
<body>
<div id="app">

<!-- HEADER -->

<div class="hdr">
  <div class="header-title hdr-title">家計簿 <em>Kakeibo</em></div>
  <div class="hdr-pill" id="hdrPill" onclick="goToday()">Today</div>
</div>

<!-- CONTENT -->

<div class="content" id="contentArea">

  <!-- ═══ JOURNAL PAGE ═══ -->

  <div class="page on" id="pg-journal">
    <div class="hero" id="heroCard">
      <div class="h-eye">Net Position · <span id="hLbl">—</span></div>
      <div class="h-net" id="hNet">S$ 0.00</div>
      <div class="h-row">
        <div class="h-item"><div class="h-item-l">Income</div><div class="h-item-v g" id="hInc">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Expenses</div><div class="h-item-v r" id="hExp">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Exp</div><div class="h-item-v r" id="hYTDE">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="mScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Kakeibo Breakdown</div>
      <div class="kk-grid">
        <div class="kk-card needs"><div class="kk-l">🏠 Needs</div><div class="kk-v" id="kkN">0.00</div><div class="kk-s" id="kkNc">0 items</div></div>
        <div class="kk-card wants"><div class="kk-l">✨ Wants</div><div class="kk-v" id="kkW">0.00</div><div class="kk-s" id="kkWc">0 items</div></div>
        <div class="kk-card cult"><div class="kk-l">📚 Culture</div><div class="kk-v" id="kkC">0.00</div><div class="kk-s" id="kkCc">0 items</div></div>
        <div class="kk-card unex"><div class="kk-l">⚡ Unexpected</div><div class="kk-v" id="kkU">0.00</div><div class="kk-s" id="kkUc">0 items</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:14px;padding-bottom:72px">
      <div class="s-ttl">Expense Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="txList"></div>
    </div>
  </div>

  <!-- ═══ BUDGET PAGE ═══ -->

  <div class="page" id="pg-budget">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Budget vs Actual</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="bYearSel"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="bMonthSel"></select>
        <div class="mchip" onclick="openSheet('budgetEditSh')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants);font-size:11px;padding:5px 10px">✏️ Set Budget</div>
      </div>
      <div class="card">
        <table class="bvsa">
          <thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Deviation</th></tr></thead>
          <tbody id="bvsaBody"></tbody>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:15px;padding-bottom:72px">
      <div class="s-ttl">Monthly Budget vs Actual</div>
      <div class="card" style="padding:13px 11px 10px">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="chart-lg" id="bvaLg"></div>
      </div>
    </div>
  </div>

  <!-- ═══ ANALYTICS PAGE ═══ -->

  <div class="page" id="pg-analytics">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Period</div>
      <div class="ac-ctrl">
        <div class="seg">
          <button class="segb on" id="acBtnM" onclick="setAcMode('month')">Monthly</button>
          <button class="segb" id="acBtnA" onclick="setAcMode('accum')">Accumulated</button>
        </div>
        <select class="sel" id="acYear"></select>
        <select class="sel" id="acMon"></select>
      </div>
      <div style="font-size:10.5px;color:var(--t3);font-family:var(--fm);padding:3px 2px 8px" id="acLblRow">—</div>
      <div class="ac-stat-g">
        <div class="ac-stat"><div class="ac-sl">Income</div><div class="ac-sv pos" id="acInc">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Expenses</div><div class="ac-sv neg" id="acExp">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Net</div><div class="ac-sv" id="acNet">0.00</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Expense Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="ePieSvg"></svg><div class="pie-ctr" id="ePieCtr"></div></div>
          <div class="pie-lgnd" id="ePieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Income Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="iPieSvg"></svg><div class="pie-ctr" id="iPieCtr"></div></div>
          <div class="pie-lgnd" id="iPieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Monthly Net Position</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="ntYearSel" onchange="renderNetTable()"></select>
      </div>
      <div class="card" style="overflow:auto">
        <table class="nt" id="ntTbl">
          <thead><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th><th>Exp/Inc%</th></tr></thead>
          <tbody id="ntBody"></tbody>
          <tfoot><tr id="ntFoot"><td colspan="5" style="padding:7px 8px;font-size:10.5px;color:var(--t3);text-align:center;font-style:italic;font-family:var(--fn)">Full year summary</td></tr></tfoot>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Spending by Category <span style="font-size:9.5px;color:var(--t3);font-family:var(--fm);font-weight:400">— follows period above</span></div>
      <div class="card" style="padding:12px 11px"><div id="catBars"></div></div>
    </div>
  </div>

  <!-- ═══ INCOME PAGE ═══ -->

  <div class="page" id="pg-income">
    <div class="hero" style="background:linear-gradient(135deg,#162a20 0%,#1a3228 100%);border-color:rgba(37,107,71,.25)">
      <div class="h-eye" style="color:rgba(126,232,168,.4)">Total Income · <span id="iLbl">—</span></div>
      <div class="h-net pos" id="hIncT">S$ 0.00</div>
      <div class="h-row" style="border-color:rgba(126,232,168,.1)">
        <div class="h-item"><div class="h-item-l">Active</div><div class="h-item-v g" id="hAct">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Passive</div><div class="h-item-v b" id="hPas">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Inc</div><div class="h-item-v g" id="hIYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hINYTD">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="iMScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Income by Category</div>
      <div class="card" style="padding:12px 11px"><div id="incBars"></div></div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Income Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="incTxList"></div>
    </div>
  </div>

  <!-- ═══ SETTINGS PAGE ═══ -->

  <div class="page" id="pg-settings">
    <div class="s"><div class="s-ttl" style="padding-top:8px">Manage</div></div>
    <div class="card" style="margin:0 15px">
      <div class="si" onclick="openSheet('catSh')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-t"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('incCatSh')"><div class="si-ico" style="background:var(--inc-bg)">💼</div><div class="si-t"><div class="si-title">Income Categories</div><div class="si-sub">Active / passive types</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('budgetEditSh')"><div class="si-ico" style="background:var(--unex-bg)">🎯</div><div class="si-t"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set per-month Kakeibo budgets</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('importSh')"><div class="si-ico" style="background:var(--cult-bg)">📂</div><div class="si-t"><div class="si-title">Import Statement</div><div class="si-sub">CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('divSh')"><div class="si-ico" style="background:var(--pass-bg)">📈</div><div class="si-t"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-t"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="document.getElementById('backupIn').click()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-t"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
    </div>
    <div class="s" style="margin-top:16px">
      <div class="s-ttl">Kakeibo Philosophy</div>
      <div class="card" style="margin:0;padding:12px 13px">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5">
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport, insurance</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment, travel</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--cult);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, wellness, personal growth</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--unex);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical, one-off costs</div></div>
        </div>
      </div>
    </div>
    <div style="text-align:center;padding:18px;font-family:var(--fs);font-style:italic;font-size:11.5px;color:var(--t3)">家計簿 · Your personal money journal · v7.0</div>
  </div>

</div><!-- /content -->

<!-- TAB BAR -->

<div class="tabbar">
  <div class="ti on" id="tab-journal" onclick="goTab('journal')"><div class="ti-ico">📔</div><div class="ti-lbl">Journal</div></div>
  <div class="ti" id="tab-budget" onclick="goTab('budget')"><div class="ti-ico">🎯</div><div class="ti-lbl">Budget</div></div>
  <div class="ti" id="tab-analytics" onclick="goTab('analytics')"><div class="ti-ico">📊</div><div class="ti-lbl">Analytics</div></div>
  <div class="ti" id="tab-income" onclick="goTab('income')"><div class="ti-ico">💰</div><div class="ti-lbl">Income</div></div>
  <div class="ti" id="tab-settings" onclick="goTab('settings')"><div class="ti-ico">⚙️</div><div class="ti-lbl">More</div></div>
</div>
</div><!-- /app -->

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<div class="toast" id="toast"></div>
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM -->

<div class="cf" id="cfDlg">
  <div class="cf-bg" onclick="closeCf()"></div>
  <div class="cf-box">
    <div class="cf-t" id="cfT">Delete entry?</div>
    <div class="cf-s" id="cfS">This action cannot be undone.</div>
    <div class="cf-acts"><button class="cfb cfb-c" onclick="closeCf()">Cancel</button><button class="cfb cfb-d" id="cfOk">Delete</button></div>
  </div>
</div>

<!-- ADD/EDIT EXPENSE -->

<div class="sheet" id="expSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="expShT">Add Expense</div><button class="sh-x" onclick="closeSheet('expSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="expBnr" style="display:none">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDT">Today</span></button>
      <div class="cal" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur">S$</div><input class="fa-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="expCat"></select></div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="pills" id="expPills">
        <div class="pill" data-t="needs" onclick="pickT(this,'needs')">🏠 Needs</div>
        <div class="pill" data-t="wants" onclick="pickT(this,'wants')">✨ Wants</div>
        <div class="pill" data-t="cult" onclick="pickT(this,'cult')">📚 Culture</div>
        <div class="pill" data-t="unex" onclick="pickT(this,'unex')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="expNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn" id="expSaveB" onclick="saveExp()">Save Expense</button>
    <button class="btn dng" id="expDelB" style="display:none" onclick="delExp()">🗑 Delete</button>
  </div>
</div>

<!-- ADD/EDIT INCOME -->

<div class="sheet" id="incSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="incShT" style="color:var(--inc)">Add Income</div><button class="sh-x" onclick="closeSheet('incSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="incBnr" style="display:none;border-color:rgba(37,107,71,.25);background:var(--inc-bg);color:var(--inc)">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDT">Today</span></button>
      <div class="cal" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur" style="color:var(--inc)">S$</div><input class="fa-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--inc)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="incCat"></select></div>
    <div class="fg"><label class="flbl">Income Type</label><select class="fse" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select></div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="incNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn inc" id="incSaveB" onclick="saveInc()">Save Income</button>
    <button class="btn dng" id="incDelB" style="display:none" onclick="delInc()">🗑 Delete</button>
  </div>
</div>

<!-- BUDGET EDIT -->

<div class="sheet" id="budgetEditSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">🎯 Set Budget</div><button class="sh-x" onclick="closeSheet('budgetEditSh')">✕</button></div>
  <div class="sh-body">
    <div class="fg" style="margin-bottom:10px">
      <label class="flbl">Month</label>
      <select class="fse" id="budMSel" onchange="renderBudgetEditBody(this.value)"></select>
    </div>
    <p style="font-size:12px;color:var(--t2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category. Saves per month independently.</p>
    <div id="budEditBody"></div>
    <button class="btn" style="margin-top:13px" onclick="saveBudget()">Save Budget</button>
  </div>
</div>

<!-- EXPENSE CATEGORIES -->

<div class="sheet" id="catSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl">Expense Categories</div><button class="sh-x" onclick="closeSheet('catSh')">✕</button></div><div class="sh-body" id="catBody"></div></div>

<!-- INCOME CATEGORIES -->

<div class="sheet" id="incCatSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl" style="color:var(--inc)">Income Categories</div><button class="sh-x" onclick="closeSheet('incCatSh')">✕</button></div><div class="sh-body" id="incCatBody"></div></div>

<!-- IMPORT -->

<div class="sheet" id="importSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">Import Statement</div><button class="sh-x" onclick="closeSheet('importSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Upload a CSV or Excel (.xlsx) bank / card statement. Map the columns, then import.</p>
    <div class="it-tog"><button class="itb exp" id="itE" onclick="setIT('expense')">💸 Expenses</button><button class="itb" id="itI" onclick="setIT('income')">💰 Income</button></div>
    <div class="uz" id="upZ" onclick="document.getElementById('stmtF').click()" ondragover="event.preventDefault();this.classList.add('hov')" ondragleave="this.classList.remove('hov')" ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div><div class="uz-t">Tap to choose file<br><span style="color:var(--t3)">or drag & drop</span></div><div class="uz-s">CSV · XLSX · DBS · OCBC · UOB formats</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="s-ttl" style="padding:0 0 8px">Map Columns</div>
      <div class="cm-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="cm-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="cm-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="cm-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto-detect)</option></select></div>
      <div class="prev-b" id="prevB">
        <div style="font-size:10.5px;font-weight:600;color:var(--t2);letter-spacing:.5px;text-transform:uppercase;margin-bottom:6px">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="p-stats"><div class="pst"><div class="pst-v" id="stR">—</div><div class="pst-l">Rows</div></div><div class="pst"><div class="pst-v" id="stT">—</div><div class="pst-l">Total S$</div></div><div class="pst"><div class="pst-v" id="stS">—</div><div class="pst-l">Skipped</div></div></div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fse" id="impDef"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- DIVIDENDS -->

<div class="sheet" id="divSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" style="color:var(--pass)">📈 Pull Dividends</div><button class="sh-x" onclick="closeSheet('divSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Paste InvestTracker dividend data (Date, Ticker, Amount per line) or upload the CSV export.</p>
    <div class="fg"><label class="flbl">Paste Data</label><textarea class="fi" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00"></textarea></div>
    <div style="text-align:center;margin:4px 0;font-size:11px;color:var(--t3)">— or —</div>
    <div class="uz" onclick="document.getElementById('divF').click()" style="padding:14px"><div class="uz-t">Upload InvestTracker CSV export</div></div>
    <div class="fg" style="margin-top:11px"><label class="flbl">Income Category</label><select class="fse" id="divCat"></select></div>
    <button class="btn" onclick="importDivs()">Import Dividends</button>
  </div>
</div>

<!-- Hidden inputs -->

<input type="file" id="stmtF" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divF"  accept=".csv,.txt"       style="display:none" onchange="handleDivF(event)"/>
<input type="file" id="backupIn" accept=".json"         style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   SERVICE WORKER — CACHE-BUSTING (inline, no external file)
   Uses channel messaging to force-refresh cached pages
═══════════════════════════════════════════════════ */
const SW_VERSION = 'kakeibo-v7.0';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    // When a new SW is found, skip waiting and reload
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          nw.postMessage({type:'SKIP_WAITING'});
        }
      });
    });
  }).catch(()=>{});
  // Reload when new SW takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!sessionStorage.getItem('sw_reloading')) {
      sessionStorage.setItem('sw_reloading','1');
      location.reload();
    }
  });
}

/* ═══════════════════════════════════════════════════
   DATA STORE  — key stays 'kakeibo_v4' to preserve user data
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EC = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'cult'},
  {id:'c11',name:'Self-Care',type:'cult'},{id:'c12',name:'Gym / Wellness',type:'cult'},
  {id:'c13',name:'Medical',type:'unex'},{id:'c14',name:'Repairs',type:'unex'},
  {id:'c15',name:'Tax',type:'unex'},
];
const DEF_IC = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BGT = {needs:2000,wants:800,cult:300,unex:500};

function loadDB() {
  try {
    const r = localStorage.getItem(SKEY);
    if (r) {
      const d = JSON.parse(r);
      // Migrate old type keys (culture→cult, unexpected→unex)
      const migrate = t => t==='culture'?'cult':t==='unexpected'?'unex':t;
      if (d.transactions) d.transactions.forEach(t=>{t.type=migrate(t.type);});
      if (d.expCats) d.expCats.forEach(c=>{c.type=migrate(c.type);});
      return d;
    }
  } catch(e) {}
  return {transactions:[],income:[],expCats:DEF_EC,incCats:DEF_IC,budgets:{...DEF_BGT},budgetsByMonth:{}};
}
function saveDB() { localStorage.setItem(SKEY, JSON.stringify(DB)); }
let DB = loadDB();
if (!DB.budgets) DB.budgets={...DEF_BGT};
if (!DB.budgetsByMonth) DB.budgetsByMonth={};
if (!DB.expCats) DB.expCats=DEF_EC;
if (!DB.incCats) DB.incCats=DEF_IC;

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calSt={};
let expKT='', editEId=null, editIId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];
let acMode='month';

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const N2 = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fS  = n => 'S$ '+N2(Math.abs(n));
const mk  = d => d.slice(0,7);
const yr  = d => d.slice(0,4);
const mlbl= k => { const [y,m]=k.split('-'); return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'}); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const EC  = id => DB.expCats.find(c=>c.id===id)||null;
const IC  = id => DB.incCats.find(c=>c.id===id)||null;
const KI  = {needs:'🏠',wants:'✨',cult:'📚',unex:'⚡'};
const KC  = {needs:'#3d6b5f',wants:'#a0521a',cult:'#5f4a8f',unex:'#8a6a18'};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dstr= d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pDS = s => { const [y,m,d]=s.split('-'); return new Date(+y,+m-1,+d); };
const fDD = d => d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function allMonths() {
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  const n=new Date(); s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);
  return [...s].sort().reverse();
}
function allYears() {
  const s=new Set(allMonths().map(m=>yr(m)));
  return [...s].sort().reverse();
}
function monthsForYear(y) {
  return allMonths().filter(m=>m.startsWith(y));
}
function ensureSel() {
  const ms=allMonths();
  if (!selMonth||!ms.includes(selMonth)) {
    const n=new Date(); const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function ytdMs() { const y=new Date().getFullYear().toString(); return allMonths().filter(m=>m.startsWith(y)); }
function ytdE() { return DB.transactions.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0); }
function ytdI() { return DB.income.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0); }

function getBudget(monthKey) {
  const bm=DB.budgetsByMonth&&DB.budgetsByMonth[monthKey];
  if(bm){const{_cats,...clean}=bm; return clean;} // strip per-cat data
  return DB.budgets||DEF_BGT;
}

/* ── Year/Month dropdown builder ── */
function buildYMSels(yearId, monthId, defaultMonth, onchange) {
  const yrs=allYears();
  const ySel=document.getElementById(yearId);
  const mSel=document.getElementById(monthId);
  if (!ySel||!mSel) return;
  const curY=defaultMonth?yr(defaultMonth):yrs[0];
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function rebuildMonths() {
    const y=ySel.value;
    const ms=monthsForYear(y);
    const curM=defaultMonth&&mk(defaultMonth).startsWith(y)?mk(defaultMonth):ms[0]||`${y}-01`;
    mSel.innerHTML=ms.length?ms.map(m=>`<option value="${m}"${m===curM?' selected':''}>${mlbl(m)}</option>`).join(''):`<option value="${y}-01">No data</option>`;
    if(onchange) onchange();
  }
  ySel.onchange=()=>{rebuildMonths();};
  mSel.onchange=()=>{if(onchange)onchange();};
  rebuildMonths();
}
function getSelMonth(yearId, monthId) {
  const mSel=document.getElementById(monthId);
  return mSel?mSel.value:selMonth;
}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t) {
  activeTab=t;
  document.querySelectorAll('.ti').forEach(el=>el.classList.remove('on'));
  document.getElementById('tab-'+t).classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('pg-'+t).classList.add('on');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--inc)';fab.style.boxShadow='0 5px 18px rgba(37,107,71,.35)';}
    else{fab.style.background='var(--acc)';fab.style.boxShadow='0 5px 18px rgba(160,82,26,.38)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIId=null;openSheet('incSh');}
  else{editEId=null;openSheet('expSh');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureSel();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'Today';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics') renderAnalytics();
  if(activeTab==='income')    renderIncome();
}
function goToday(){
  const n=new Date(); selMonth=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  renderAll();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=allMonths(); ensureSel();
  ['mScroll','iMScroll'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
    // Scroll active chip into view
    const active=el.querySelector('.mchip.on');
    if(active) setTimeout(()=>active.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),50);
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureSel();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;
  document.getElementById('hLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('hNet');
  hn.textContent=(net<0?'−':'')+fS(net);
  hn.className='h-net '+(net>=0?'pos':'neg');
  document.getElementById('hInc').textContent=N2(totI);
  document.getElementById('hExp').textContent=N2(totE);
  document.getElementById('hYTD').textContent=N2(ytdI()-ytdE());
  document.getElementById('hYTDE').textContent=N2(ytdE());
  ['needs','wants','cult','unex'].forEach(t=>{
    const its=txns.filter(x=>{const c=EC(x.catId);return c&&c.type===t;});
    const sum=its.reduce((s,i)=>s+i.amount,0);
    const map={needs:'N',wants:'W',cult:'C',unex:'U'};
    document.getElementById('kk'+map[t]).textContent=N2(sum);
    document.getElementById('kk'+map[t]+'c').textContent=its.length+' item'+(its.length!==1?'s':'');
  });
  renderTxList('txList',txns,false);
}

/* ── Generic transaction list renderer ── */
function renderTxList(cid, txns, isInc) {
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  // Group by date
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    const dlbl=d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short'});
    g.innerHTML=`<div class="tx-grp-hdr">${dlbl}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml,kcls;
      if(isInc){
        const cat=IC(tx.catId); type='income'; ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active Income':'Passive Income');
        amtHtml=`+${N2(tx.amount)}`;kcls='income';
      }else{
        const cat=EC(tx.catId); kcls=cat?cat.type:'needs';
        ico=KI[kcls]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(kcls==='needs'?'Needs':kcls==='wants'?'Wants':kcls==='cult'?'Culture':'Unexpected');
        amtHtml=`−${N2(tx.amount)}`;
      }
      const did=isInc?`i-${tx.id}`:`e-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-row ${kcls}" id="${did}"
             ontouchstart="swS(event,'${did}')" ontouchmove="swM(event,'${did}')" ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amt">${amtHtml}</div>
          </div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureSel();
  // Init year/month selects if not done
  buildYMSels('bYearSel','bMonthSel',selMonth,()=>{
    const m=getSelMonth('bYearSel','bMonthSel');
    renderBvsaTable(m); renderBvaChart(m);
  });
  const m=getSelMonth('bYearSel','bMonthSel')||selMonth;
  renderBvsaTable(m);
  renderBvaChart(m);
}

function renderBvsaTable(monthKey){
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const types=['needs','wants','cult','unex'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'};
  let totB=0,totA=0;
  const tbody=document.getElementById('bvsaBody'); tbody.innerHTML='';
  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgt[type])||0;
    const dev=act-bv; const pct=bv>0?(dev/bv*100):null;
    totB+=bv; totA+=act;
    const cls=dev>0?'ov':dev<0?'un':'ze';
    const sign=dev>=0?'+':'−';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="kk-name"><div class="kk-dot" style="background:${KC[type]}"></div>${labels[type]}</div></td>
      <td>${bv>0?N2(bv):'—'}</td>
      <td style="color:${act>bv&&bv>0?'var(--over)':'inherit'}">${N2(act)}</td>
      <td><div class="dv ${cls}">
        <span class="dv-a">${bv>0?sign+N2(Math.abs(dev)):'—'}</span>
        <span class="dv-p">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });
  const tdev=totA-totB; const tpct=totB>0?(tdev/totB*100):null;
  const tcls=tdev>0?'ov':tdev<0?'un':'ze';
  const tr=document.createElement('tr'); tr.className='tot';
  tr.innerHTML=`<td>Total</td><td>${totB>0?N2(totB):'—'}</td><td style="color:${tdev>0?'var(--over)':'inherit'}">${N2(totA)}</td>
    <td><div class="dv ${tcls}"><span class="dv-a">${totB>0?(tdev>=0?'+':'−')+N2(Math.abs(tdev)):'—'}</span><span class="dv-p">${tpct!==null?(tpct>=0?'+':'')+tpct.toFixed(2)+'%':'—'}</span></div></td>`;
  tbody.appendChild(tr);
}

function renderBvaChart(monthKey){
  const svg=document.getElementById('bvaSvg');
  const lg=document.getElementById('bvaLg');
  if(!svg||!lg)return;
  const types=['needs','wants','cult','unex'];
  const labels={needs:'Needs',wants:'Wants',cult:'Culture',unex:'Unexpect.'};
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const acts=types.map(t=>txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===t;}).reduce((s,x)=>s+x.amount,0));
  const bgts=types.map(t=>parseFloat(bgt[t])||0);
  const maxV=Math.max(...acts,...bgts,1);
  const W=310,H=150,PAD={t:10,r:8,b:30,l:40};
  const iW=W-PAD.l-PAD.r,iH=H-PAD.t-PAD.b;
  const gW=iW/types.length, bW=gW*.5;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';
  [0,.25,.5,.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.12)" stroke-width=".6"/>`;
    const lv=maxV*p; const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${(parseFloat(yv)+3.5).toFixed(1)}" text-anchor="end" font-size="7.5" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".7"/>`;
  types.forEach((t,i)=>{
    const bx=PAD.l+i*gW+gW/2;
    const act=acts[i],bv=bgts[i];
    const aH=Math.max(act/maxV*iH,act>0?2:0);
    const barX=(bx-bW/2).toFixed(1), barY=(PAD.t+iH-aH).toFixed(1);
    s+=`<rect x="${barX}" y="${barY}" width="${bW.toFixed(1)}" height="${aH.toFixed(1)}" rx="3" fill="${KC[t]}" opacity=".82"/>`;
    if(aH>14) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)+aH-4).toFixed(1)}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)-2).toFixed(1)}" text-anchor="middle" font-size="7" fill="${KC[t]}" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    if(bv>0){
      const ly=(PAD.t+iH-bv/maxV*iH).toFixed(1);
      const lx1=(bx-gW*.44).toFixed(1),lx2=(bx+gW*.44).toFixed(1);
      s+=`<line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${KC[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${ly}" r="2.5" fill="${KC[t]}"/>`;
    }
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t]}</text>`;
  });
  svg.innerHTML=s;
  lg.innerHTML=`<div class="clg-item"><div class="clg-bar" style="background:rgba(107,90,68,.6)"></div>Actual</div><div class="clg-item"><div class="clg-line" style="color:rgba(107,90,68,.5)"></div>Budget</div>`+
    types.map(t=>`<div class="clg-item"><div class="clg-bar" style="background:${KC[t]};opacity:.8"></div>${labels[t]}</div>`).join('');
}

/* ── Budget edit ── */
function openBudgetEdit(){
  const msel=document.getElementById('budMSel');
  const ms=allMonths(); ensureSel();
  // Include next 3 months
  const lastMs=ms[0]||selMonth; const [ly,lm]=lastMs.split('-').map(Number);
  const future=[];
  for(let i=1;i<=3;i++){let m=lm+i,y=ly;if(m>12){m-=12;y++;}future.unshift(`${y}-${String(m).padStart(2,'0')}`);}
  const all=[...future,...ms];
  msel.innerHTML=all.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}
function renderBudgetEditBody(mKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[mKey]||{};
  const catBgts=existing._cats||{};
  const body=document.getElementById('budEditBody');
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  let html='';
  ['needs','wants','cult','unex'].forEach(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sumV=cats.reduce((s,cc)=>s+(parseFloat(catBgts[cc.id])||0),0);
    html+=`<div class="bd-kk-hdr"><div class="bd-kk-dot" style="background:${kkMeta[t].c}"></div><div class="bd-kk-ttl">${kkMeta[t].lbl}</div><div class="bd-kk-sum" id="kksum_${t}">S$ ${N2(sumV)}</div></div>`;
    cats.forEach(cat=>{
      html+=`<div class="bd-cat-row"><div class="bd-cat-name">${esc(cat.name)}</div><input class="bd-cat-inp" id="bc_${cat.id}" type="number" inputmode="decimal" value="${catBgts[cat.id]||''}" placeholder="0.00" oninput="recalcKkSum('${t}')"/></div>`;
    });
    if(!cats.length) html+=`<div style="padding:4px 0 4px 15px;font-size:11px;color:var(--t3)">No categories yet</div>`;
  });
  body.innerHTML=html;
  updateBudgetKkTotals();
}

function recalcKkSum(t){
  const cats=DB.expCats.filter(cc=>cc.type===t);
  const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
  const el=document.getElementById('kksum_'+t); if(el)el.textContent='S$ '+N2(sum);
  updateBudgetKkTotals();
}
function updateBudgetKkTotals(){
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  const container=document.getElementById('budKkTotals'); if(!container)return;
  container.innerHTML=['needs','wants','cult','unex'].map(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
    return`<div class="kk-tot-card"><div class="kk-tot-lbl" style="color:${kkMeta[t].c}">${kkMeta[t].lbl}</div><div class="kk-tot-val">${N2(sum)}</div></div>`;
  }).join('');
}


function saveBudget(){
  const msel=document.getElementById('budMSel');
  const mKey=msel?msel.value:selMonth;
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const catBgts={};
  DB.expCats.forEach(cat=>{
    const el=document.getElementById('bc_'+cat.id);
    if(el) catBgts[cat.id]=parseFloat(el.value)||0;
  });
  const kkTotals={};
  ['needs','wants','cult','unex'].forEach(t=>{
    kkTotals[t]=DB.expCats.filter(cc=>cc.type===t).reduce((s,cc)=>s+(catBgts[cc.id]||0),0);
  });
  DB.budgetsByMonth[mKey]={...kkTotals,_cats:catBgts};
  DB.budgets={...kkTotals};
  saveDB(); closeSheet('budgetEditSh');
  renderBudget(); toast('✓ Budget saved for '+mlbl(mKey),'ok');
}


/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
function renderAnalytics(){
  buildAcSelectors();
  updateAcCharts();
  buildNtYearSel();
  renderNetTable();
}

function setAcMode(m){
  acMode=m;
  document.getElementById('acBtnM').classList.toggle('on',m==='month');
  document.getElementById('acBtnA').classList.toggle('on',m==='accum');
  updateAcCharts();
}

function buildAcSelectors(){
  const yrs=allYears(); ensureSel();
  const curY=yr(selMonth), curM=selMonth;
  const ySel=document.getElementById('acYear');
  const mSel=document.getElementById('acMon');
  if(!ySel||!mSel)return;
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function fillMons(){
    const y2=ySel.value, ms2=monthsForYear(y2);
    const prev=mSel.value;
    mSel.innerHTML=ms2.map(m=>`<option value="${m}"${m===(prev||curM)?' selected':''}>${mlbl(m)}</option>`).join('')||`<option value="${y2}-01">No data</option>`;
    mSel.onchange=()=>updateAcCharts();
  }
  ySel.onchange=()=>{fillMons();updateAcCharts();};
  fillMons();
}


function getAcMonth(){ return document.getElementById('acMon')?.value||selMonth; }

function getAcData(){
  const m=getAcMonth();
  const selY=yr(m);
  if(acMode==='month'){
    return{txns:DB.transactions.filter(t=>mk(t.date)===m),incs:DB.income.filter(t=>mk(t.date)===m),lbl:mlbl(m)};
  }
  // Accumulated: Jan of selected year → selected month
  const lo=`${selY}-01`, hi=m;
  return{
    txns:DB.transactions.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    incs:DB.income.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    lbl:`Jan ${selY} → ${mlbl(m)}`
  };
}


function updateAcCharts(){
  const {txns,incs,lbl}=getAcData();
  const lblRow=document.getElementById('acLblRow');
  if(lblRow) lblRow.textContent=acMode==='month'?`Monthly: ${lbl}`:`Accumulated: ${lbl}`;
  const tE=txns.reduce((s,t)=>s+t.amount,0);
  const tI=incs.reduce((s,i)=>s+i.amount,0);
  const net=tI-tE;
  document.getElementById('acInc').textContent=N2(tI);
  document.getElementById('acExp').textContent=N2(tE);
  const nEl=document.getElementById('acNet');
  nEl.textContent=(net<0?'−':'')+N2(Math.abs(net));
  nEl.className='ac-sv '+(net>=0?'pos':'neg');
  const kk={needs:{v:0,n:'🏠 Needs',c:'#3d6b5f'},wants:{v:0,n:'✨ Wants',c:'#a0521a'},cult:{v:0,n:'📚 Culture',c:'#5f4a8f'},unex:{v:0,n:'⚡ Unexpected',c:'#8a6a18'}};
  txns.forEach(t=>{const cc=EC(t.catId);if(cc&&kk[cc.type])kk[cc.type].v+=t.amount;});
  const ePie=Object.values(kk).filter(d=>d.v>0).map(d=>({name:d.n,value:d.v,color:d.c}));
  drawPie('ePieSvg','ePieLgnd','ePieCtr',ePie,fS(tE),'Expenses');
  const iCats={},ICLRS=['#256b47','#185880','#5a6e1e','#5a3a7a','#6e3a1a','#1a5e6e'];
  incs.forEach(i=>{const cc=IC(i.catId);const n=cc?cc.name:'Other';if(!iCats[n])iCats[n]=0;iCats[n]+=i.amount;});
  const iPie=Object.entries(iCats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:ICLRS[i%ICLRS.length]}));
  drawPie('iPieSvg','iPieLgnd','iPieCtr',iPie,fS(tI),'Income');
  renderCatBarsFromData(txns);
}


function drawPie(svgId,lgndId,ctrId,data,centerAmt,centerLbl){
  const svg=document.getElementById(svgId),lg=document.getElementById(lgndId),ct=document.getElementById(ctrId);
  if(!svg||!lg||!ct)return;
  svg.innerHTML='';lg.innerHTML='';
  ct.innerHTML=`<div class="pie-ca">${centerAmt}</div><div class="pie-cl">${centerLbl}</div>`;
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    svg.innerHTML='<circle cx="55" cy="55" r="42" fill="none" stroke="rgba(139,118,90,.15)" stroke-width="14"/>';
    lg.innerHTML='<div style="color:var(--t3);font-size:11px;padding:4px">No data</div>'; return;
  }
  const cx=55,cy=55,r=42,sw=14,circ=2*Math.PI*r;
  let off=0;
  data.forEach(d=>{
    const pct=d.value/total, dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-off*circ).toFixed(3));
    svg.appendChild(c); off+=pct;
  });
  const h=document.createElementNS('http://www.w3.org/2000/svg','circle');
  h.setAttribute('cx',cx);h.setAttribute('cy',cy);h.setAttribute('r',r-sw/2-3);h.setAttribute('fill','var(--card)');
  svg.appendChild(h);
  lg.innerHTML=data.map(d=>`
    <div class="pie-lr">
      <div class="pie-ld" style="background:${d.color}"></div>
      <div class="pie-ln">${esc(d.name)}</div>
      <div class="pie-lp">${(d.value/total*100).toFixed(1)}%</div>
      <div class="pie-la">${N2(d.value)}</div>
    </div>`).join('');
}

function buildNtYearSel(){
  const yrs=allYears(); ensureSel();
  const sel=document.getElementById('ntYearSel'); if(!sel)return;
  const curY=yr(selMonth);
  if(!sel.innerHTML||sel.innerHTML.indexOf(curY)===-1){
    sel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  }
  sel.onchange=renderNetTable;
}

function renderNetTable(){
  const ntYSel=document.getElementById('ntYearSel');
  const y=ntYSel?ntYSel.value:(new Date().getFullYear().toString());
  const ms=monthsForYear(y);
  const tbody=document.getElementById('ntBody'); if(!tbody)return;
  tbody.innerHTML='';
  // Show all months in this year that have data, plus current month
  const dataMs=new Set(ms);
  const curMo=selMonth.startsWith(y)?selMonth:null;
  if(curMo) dataMs.add(curMo);
  const displayMs=[...dataMs].sort();
  displayMs.forEach(m=>{
    const exp=DB.transactions.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const inc=DB.income.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const net=inc-exp;
    const pct=inc>0?(exp/inc*100):null;
    const pctStr=pct!==null?pct.toFixed(2)+'%':'—';
    const pctCls=pct!==null?(pct>100?'neg':pct<85?'pos':''):'' ;
    const tr=document.createElement('tr');
    if(m===selMonth) tr.className='hi';
    tr.innerHTML=`<td>${mlbl(m)}</td><td class="pos">${N2(inc)}</td><td class="${exp>0?'neg':''}">${N2(exp)}</td><td class="${net>=0?'pos':'neg'}">${net<0?'−':''}${N2(Math.abs(net))}</td><td class="${pctCls}">${pctStr}</td>`;
    tbody.appendChild(tr);
  });
  const yExp=DB.transactions.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yInc=DB.income.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yNet=yInc-yExp;
  const yPct=yInc>0?(yExp/yInc*100):null;
  const fr=document.getElementById('ntFoot'); if(fr){
    fr.innerHTML=`<td><strong>${y} Total</strong></td><td class="pos"><strong>${N2(yInc)}</strong></td><td class="neg"><strong>${N2(yExp)}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td><td class="${yPct!==null&&yPct>100?'neg':'pos'}"><strong>${yPct!==null?yPct.toFixed(2)+'%':'—'}</strong></td>`;
  }
}


function renderCatBarsFromData(txns){
  const cats={};
  (txns||[]).forEach(t=>{const c2=EC(t.catId);const n=c2?c2.name:'Other';cats[n]=(cats[n]||0)+t.amount;});
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const max=sorted.length?sorted[0][1]:1;
  const total=sorted.reduce((s,[,v])=>s+v,0);
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data for this period</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>{
    const pct=total>0?(v/total*100).toFixed(1):'0.0';
    return`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}<span style="color:var(--t3);font-size:9.5px;margin-left:3px">${pct}%</span></div></div>`;
  }).join('');
}
function renderCatBars(){renderCatBarsFromData(getAcData().txns);};
  DB.transactions.filter(t=>mk(t.date)===m).forEach(t=>{
    const c=EC(t.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+t.amount;
  });
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncome(){
  ensureSel();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('iLbl').textContent=mlbl(selMonth);
  document.getElementById('hIncT').textContent=fS(tot);
  document.getElementById('hAct').textContent=N2(act);
  document.getElementById('hPas').textContent=N2(pas);
  document.getElementById('hIYTD').textContent=N2(ytdI());
  document.getElementById('hINYTD').textContent=N2(ytdI()-ytdE());
  const cats={};
  items.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No income data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--inc)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calSt[id]={y:date.getFullYear(),m:date.getMonth(),sel:date,cb};drawCal(id);}
function drawCal(id){
  const s=calSt[id]; if(!s)return;
  const el=document.getElementById(id); if(!el)return;
  const {y,m,sel}=s;
  const fd=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  const today=new Date();
  const ml=new Date(y,m).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-h"><button class="cal-nv" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nv" onclick="calNv('${id}',1)">›</button></div><div class="cal-g">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d emp"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===y&&sel.getMonth()===m&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' tod':''}${iS?' sel':''}" onclick="calPk('${id}',${y},${m},${d})">${d}</div>`;
  }
  h+='</div>'; el.innerHTML=h;
}
function calNv(id,d){const s=calSt[id];s.m+=d;if(s.m<0){s.m=11;s.y--;}if(s.m>11){s.m=0;s.y++;}drawCal(id);}
function calPk(id,y,m,d){const s=calSt[id];s.sel=new Date(y,m,d);s.cb(s.sel);drawCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSh')    prepExp();
  if(id==='incSh')    prepInc();
  if(id==='catSh')    renderCatSh();
  if(id==='incCatSh') renderIncCatSh();
  if(id==='budgetEditSh') openBudgetEdit();
  if(id==='divSh')    prepDivSh();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  if(!document.querySelectorAll('.sheet.on').length) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense sheet ── */
function prepExp(){
  const isE=editEId!==null;
  document.getElementById('expShT').textContent=isE?'Edit Expense':'Add Expense';
  document.getElementById('expSaveB').textContent=isE?'Update Expense':'Save Expense';
  document.getElementById('expBnr').style.display=isE?'':'none';
  document.getElementById('expDelB').style.display=isE?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KI[c.type]||''} ${c.name}</option>`;});
  sel.onchange=()=>{const c=EC(sel.value);if(c)setType(c.type);};
  if(isE){
    const tx=DB.transactions.find(t=>t.id===editEId); if(!tx)return;
    expDate=pDS(tx.date);
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId; setType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on')); expKT='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDT').textContent=fDD(d);});
}
function setType(t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKT=t;}
function pickT(el,t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKT=t;}

/* ── Income sheet ── */
function prepInc(){
  const isE=editIId!==null;
  document.getElementById('incShT').textContent=isE?'Edit Income':'Add Income';
  document.getElementById('incSaveB').textContent=isE?'Update Income':'Save Income';
  document.getElementById('incBnr').style.display=isE?'':'none';
  document.getElementById('incDelB').style.display=isE?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isE){
    const item=DB.income.find(i=>i.id===editIId); if(!item)return;
    incDate=pDS(item.date);
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value=''; document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDT').textContent=fDD(d);});
}

/* ── Edit tap ── */
function editExp(id){
  const el=document.getElementById('e-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editEId=id; openSheet('expSh');
}
function editInc(id){
  const el=document.getElementById('i-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIId=id; openSheet('incSh');
}

/* ── Save ── */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  const cat=EC(catId); const type=cat?cat.type:(expKT||'needs');
  if(editEId){
    const i=DB.transactions.findIndex(t=>t.id===editEId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    toast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate)); toast('✓ Expense saved','ok');
  }
  saveDB(); closeSheet('expSh'); renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  if(editIId){
    const i=DB.income.findIndex(x=>x.id===editIId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    toast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate)); toast('✓ Income saved','ok');
  }
  saveDB(); closeSheet('incSh'); renderAll();
}
function delExp(){showCf('Delete expense?','This entry will be removed permanently.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editEId);saveDB();closeSheet('expSh');renderAll();toast('Deleted','ok');});}
function delInc(){showCf('Delete income?','This entry will be removed permanently.',()=>{DB.income=DB.income.filter(i=>i.id!==editIId);saveDB();closeSheet('incSh');renderAll();toast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE TO DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,scx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;scx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault(); scx=e.touches[0].clientX;
  const sh=sx-scx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,80)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-scx; const el=document.getElementById(id);
  if(dx>65){
    if(el)el.style.transform='translateX(-80px)';
    const rid=id.replace(/^(e-|i-)/,'');
    showCf('Delete entry?','This cannot be undone.',
      ()=>{if(isInc)DB.income=DB.income.filter(i=>i.id!==rid);else DB.transactions=DB.transactions.filter(t=>t.id!==rid);saveDB();renderAll();toast('Deleted','ok');},
      ()=>{if(el)el.style.transform='';}
    );
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showCf(t,s,ok,cx){_cfOk=ok;_cfCx=cx||null;document.getElementById('cfT').textContent=t;document.getElementById('cfS').textContent=s;document.getElementById('cfDlg').classList.add('on');}
function closeCf(){document.getElementById('cfDlg').classList.remove('on');if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;}
document.getElementById('cfOk').onclick=()=>{document.getElementById('cfDlg').classList.remove('on');if(_cfOk){_cfOk();_cfOk=null;}};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
function renderCatSh(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${KC[c.type]||'#888'}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chEC('${c.id}',this.value)">
        ${['needs','wants','cult','unex'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}
      </select>
      <button class="cm-del" onclick="rmEC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="ncn" placeholder="New category…" type="text"/><select class="fse" id="nct" style="width:100px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="cult">📚 Culture</option><option value="unex">⚡ Unexpected</option></select><button class="add-b" onclick="addEC()">Add</button></div>`;
  body.innerHTML=h;
}
function chEC(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSh();}}
function rmEC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSh();renderAll();}
function addEC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){toast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSh();toast('✓ Added','ok');}

function renderIncCatSh(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--inc)':'var(--pass)';
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${clr}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t" style="color:${clr}">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chIC('${c.id}',this.value)">
        <option value="active"${c.type==='active'?' selected':''}>Active</option>
        <option value="passive"${c.type==='passive'?' selected':''}>Passive</option>
      </select>
      <button class="cm-del" onclick="rmIC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="nin" placeholder="New income category…" type="text"/><select class="fse" id="nit" style="width:95px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-b inc" onclick="addIC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIC(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSh();}}
function rmIC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSh();}
function addIC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){toast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSh();toast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   IMPORT (CSV / XLSX) — ROBUST PARSER
═══════════════════════════════════════════════════ */
function setIT(t){
  impType=t;
  document.getElementById('itE').className='itb'+(t==='expense'?' exp':'');
  document.getElementById('itI').className='itb'+(t==='income'?' inc':'');
  updImpCat();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZ').classList.remove('hov');const f=e.dataTransfer.files[0];if(f)procFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)procFile(f);e.target.value='';}
function procFile(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.csv')){const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);}
  else if(n.endsWith('.xlsx')||n.endsWith('.xls')){const r=new FileReader();r.onload=ev=>parseXLSX(ev.target.result);r.readAsArrayBuffer(f);}
  else toast('Upload CSV or Excel file','err');
}
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n'); let hi=0;
  while(hi<lines.length&&!lines[hi].trim())hi++;
  if(hi>=lines.length){toast('Empty file','err');return;}
  stmtHdrs=csvSplit(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=csvSplit(lines[i]);
    if(vals.every(v=>!v.trim()))continue;
    const row={};stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){toast('No data rows','err');return;}
  showMapper();
}
function csvSplit(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}
    else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);return res.map(s=>s.replace(/^"|"$/g,''));
}
async function parseXLSX(buf){
  toast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const sk=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const rows=parseSheetXML(zip[sk]||'',ss);
    if(!rows.length){toast('No sheet data','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){toast('No data rows','err');return;}
    showMapper();
  }catch(e){toast('Excel error — try CSV export','err');}
}
async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf),files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true),csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true),exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl,cd=bytes.slice(ds,ds+csz);
    if(comp===0)files[fn]=new TextDecoder().decode(cd);
    else if(comp===8&&typeof DecompressionStream!=='undefined'){
      try{const d=new DecompressionStream('deflate-raw');const w=d.writable.getWriter(),r=d.readable.getReader();w.write(cd);w.close();
        const ch=[];let done=false;while(!done){const{value,done:dd}=await r.read();if(dd)done=true;else ch.push(value);}
        const tot=ch.reduce((s,c)=>s+c.length,0),out=new Uint8Array(tot);let pos=0;
        ch.forEach(c=>{out.set(c,pos);pos+=c.length;});files[fn]=new TextDecoder().decode(out);}catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}
function parseSSXML(xml){if(!xml)return[];const res=[];const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(xml))!==null){const t=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));res.push(t.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));}return res;}
function parseSheetXML(xml,ss){if(!xml)return[];const rows=[];const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;while((rm=rRe.exec(xml))!==null){const cells=[];const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;while((cm=cRe.exec(rm[1]))!==null){const t=(cm[1].match(/\bt="([^"]+)/)||[])[1]||'';const v=(cm[2].match(/<v>([^<]*)<\/v>/)||[])[1]||'';const fi=(cm[2].match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';cells.push(fi||(t==='s'?ss[parseInt(v)]||'':v));}if(cells.length)rows.push(cells);}return rows;}

function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  updImpCat(); renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCat(){
  const sel=document.getElementById('impDef'); if(!sel)return;
  sel.innerHTML=(impType==='income'?DB.incCats:DB.expCats).map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}
function colV(row,sid){const idx=parseInt(document.getElementById(sid).value);return isNaN(idx)?'':String(Object.values(row)[idx]||'').trim();}

function parseAmt(s){
  if(!s)return 0; let str=String(s).trim();
  if(!str||str==='—'||str==='-')return 0;
  const neg=str.startsWith('(')||str.startsWith('-');
  str=str.replace(/[^0-9.,]/g,'');if(!str)return 0;
  const lc=str.lastIndexOf(','),ld=str.lastIndexOf('.');
  if(lc>ld)str=str.replace(/\./g,'').replace(',','.');else str=str.replace(/,/g,'');
  const n=parseFloat(str);return isNaN(n)?0:(neg?-Math.abs(n):n);
}
function parseDt(s){
  if(!s)return null; let str=String(s).trim().replace(/^"|"$/g,'');if(!str)return null;
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{const[,a,b,y]=m;const yr2=y.length===2?'20'+y:y;return`${yr2}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;}}
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{const yr2=m[3].length===2?'20'+m[3]:m[3];return`${yr2}-${mo[m[2].toLowerCase().slice(0,3)]||'01'}-${m[1].padStart(2,'0')}`;}}
  const serial=parseFloat(str);if(!isNaN(serial)&&serial>1000&&serial<100000){const d=new Date((serial-25569)*86400*1000);if(!isNaN(d.getTime()))return dstr(d);}
  const nd=new Date(str);if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}
function renderPreview(){
  document.getElementById('prevB').className='prev-b on';
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(r=>{const a=parseAmt(colV(r,'mAmt')),d=parseDt(colV(r,'mDate'));if(d&&a!==0){valid++;total+=Math.abs(a);}else skipped++;});
  document.getElementById('prevCt').textContent=`(${valid}/${parsedRows.length})`;
  document.getElementById('stR').textContent=valid;
  document.getElementById('stT').textContent=N2(total);
  document.getElementById('stS').textContent=skipped;
  document.getElementById('prevRows').innerHTML=parsedRows.slice(0,5).map(r=>{
    const d=parseDt(colV(r,'mDate'))||'?',de=colV(r,'mDesc')||'—',a=parseAmt(colV(r,'mAmt'));
    return`<div class="prev-r"><div class="prev-dt">${d}</div><div class="prev-de">${esc(de)}</div><div class="prev-am ${impType==='income'?'ia':'ea'}">${impType==='income'?'+':'−'}${N2(Math.abs(a))}</div></div>`;
  }).join('');
}

const EXP_KW=[[/grab|gojek|taxi|mrt|bus|ez.link|transport/i,'Transport'],[/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart/i,'Groceries'],[/restaurant|cafe|kopi|hawker|food|mcdonald|kfc|subway|dining/i,'Dining Out'],[/netflix|spotify|cinema|shaw|cathay|movie|entertainment/i,'Entertainment'],[/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|dental/i,'Medical'],[/insurance|prudential|aia|great.eastern/i,'Insurance'],[/book|course|education|udemy|skillsfuture/i,'Books & Edu'],[/gym|fitness|yoga|wellness|spa/i,'Gym / Wellness'],[/iras|tax/i,'Tax'],[/repair|renovation/i,'Repairs']];
const INC_KW=[[/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],[/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],[/bonus/i,'Bonus']];

function doImport(){
  const defCat=document.getElementById('impDef').value;
  let added=0,skipped=0;
  parsedRows.forEach(r=>{
    const dt=parseDt(colV(r,'mDate')),amt=parseAmt(colV(r,'mAmt')),desc=colV(r,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCat;
    if(impType==='expense'){
      for(const[re,nm] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:EC(catId)?.type||'needs',note:desc});
    }else{
      for(const[re,nm] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:IC(catId)?.type||'active',note:desc});
    }
    added++;
  });
  saveDB(); closeSheet('importSh'); renderAll();
  toast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   DIVIDENDS
═══════════════════════════════════════════════════ */
function prepDivSh(){
  const sel=document.getElementById('divCat'); sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivF(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{document.getElementById('divPaste').value=ev.target.result;};r.readAsText(f);e.target.value='';}
function importDivs(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCat').value;
  if(!raw){toast('Paste or upload data','err');return;}
  let added=0,skipped=0;
  raw.split(/\r?\n/).forEach(line=>{
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/))return;
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{if(!dt){const pd=parseDt(p);if(pd)dt=pd;}if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);if(!desc&&isNaN(parseFloat(p))&&!parseDt(p))desc=p;});
    if(!dt||!amt){skipped++;return;}
    if(DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId)){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSh');renderAll();
  toast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   BACKUP
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(u);
  toast('✓ Exported','ok');
}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);
      if(d.transactions!==undefined){
        DB=d;if(!DB.budgets)DB.budgets={...DEF_BGT};if(!DB.budgetsByMonth)DB.budgetsByMonth={};
        saveDB();renderAll();toast('✓ Backup restored','ok');
      }else toast('Invalid backup file','err');
    }catch{toast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let _tt;
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal')&&!e.target.closest('.dbtn'))
    document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
:root{
  --bg:#f5efe6;--bg2:#ede5d8;--bg3:#e3d9c8;--bg4:#d4c8b4;
  --card:#faf6f0;--card2:#f0e8da;
  --b1:rgba(139,118,90,.18);--b2:rgba(139,118,90,.32);--b3:rgba(139,118,90,.5);
  --t1:#2d2417;--t2:#6b5a44;--t3:#9c8a73;--tinv:#faf6f0;
  --needs:#3d6b5f;--needs-bg:rgba(61,107,95,.1);
  --wants:#a0521a;--wants-bg:rgba(160,82,26,.1);
  --cult:#5f4a8f;--cult-bg:rgba(95,74,143,.1);
  --unex:#8a6a18;--unex-bg:rgba(138,106,24,.1);
  --inc:#256b47;--inc-bg:rgba(37,107,71,.1);
  --pass:#185880;--pass-bg:rgba(24,88,128,.1);
  --pos:#256b47;--neg:#9b2f25;
  --acc:#a0521a;--gold:#8a6a18;
  --over:#9b2f25;--over-bg:rgba(155,47,37,.08);
  --under:#256b47;--under-bg:rgba(37,107,71,.08);
  --r:14px;--rs:9px;
  --tab:58px;--hdr:62px;
  --st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);
  --fs:'Lora',Georgia,serif;--fn:'IBM Plex Sans','Helvetica Neue',sans-serif;--fm:'IBM Plex Mono','Courier New',monospace;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:var(--fn);background:var(--bg);color:var(--t1);overflow:hidden;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;user-select:none;font-size:14px;line-height:1.5}
input,select,textarea{font-family:var(--fn)}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ── Shell ── */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}
.hdr{flex-shrink:0;height:calc(var(–hdr) + var(–st));padding-top:var(–st);background:var(–bg);border-bottom:1.5px solid var(–b2);display:flex;align-items:flex-end;padding-bottom:12px;padding-inline:18px;gap:8px;z-index:50}
.hdr-title{font-family:var(–fs);font-size:20px;font-weight:700;flex:1;color:var(–t1)}
.hdr-title em{color:var(–acc);font-style:italic}
.hdr-pill{font-family:var(–fm);font-size:10.5px;color:var(–t2);background:var(–bg3);border:1px solid var(–b2);border-radius:18px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.tabbar{flex-shrink:0;height:calc(var(–tab) + var(–sb));padding-bottom:var(–sb);background:var(–card);border-top:1.5px solid var(–b2);display:flex;align-items:stretch;z-index:50}
.ti{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding-top:6px;-webkit-tap-highlight-color:transparent}
.ti:active{opacity:.7}
.ti-ico{font-size:18px}
.ti-lbl{font-size:9.5px;font-weight:600;color:var(–t3);letter-spacing:.5px;text-transform:uppercase}
.ti.on .ti-lbl{color:var(–acc)}
.ti.on .ti-ico{transform:scale(1.1)}
.page{display:none;animation:pgIn .2s ease;padding-bottom:28px}
.page.on{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}

/* ── Sections ── */
.s{padding:13px 15px 0}
.s-ttl{font-family:var(–fs);font-size:11.5px;font-weight:600;color:var(–t3);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:9px;padding-left:2px}
.card{background:var(–card);border:1px solid var(–b1);border-radius:var(–r);overflow:hidden}

/* ── Dropdown row ── */
.dr{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.dr-lbl{font-size:11.5px;color:var(–t2);font-weight:500;flex-shrink:0}
.sel{appearance:none;-webkit-appearance:none;background:var(–card);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:12px;font-weight:500;padding:5px 26px 5px 9px;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 8px center;cursor:pointer;outline:none;flex-shrink:0}
.sel:focus{border-color:var(–acc)}
.seg{display:flex;background:var(–bg3);border:1px solid var(–b1);border-radius:7px;padding:2px;gap:2px;flex-shrink:0}
.segb{padding:5px 11px;border-radius:5px;border:none;background:none;color:var(–t2);font-size:11.5px;font-weight:500;cursor:pointer;font-family:var(–fn);transition:all .15s;white-space:nowrap}
.segb.on{background:var(–card);color:var(–t1);box-shadow:0 1px 3px rgba(0,0,0,.12)}

/* ── Hero ── */
.hero{margin:13px 15px 10px;background:var(–t1);border-radius:16px;padding:20px 18px 16px;position:relative;overflow:hidden}
.hero::after{content:’’;position:absolute;top:-35px;right:-25px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.04);pointer-events:none}
.h-eye{font-family:var(–fm);font-size:9.5px;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.h-net{font-family:var(–fs);font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1;color:#fff}
.h-net.pos{color:#7ee8a8}
.h-net.neg{color:#f09090}
.h-row{display:flex;gap:0;margin-top:13px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
.h-item{flex:1;min-width:0;padding-right:12px}
.h-item-l{font-size:9px;color:rgba(255,255,255,.4);letter-spacing:.7px;text-transform:uppercase;margin-bottom:2px;font-family:var(–fn);white-space:nowrap}
.h-item-v{font-family:var(–fm);font-size:12.5px;font-weight:500;color:#fff;white-space:nowrap}
.h-item-v.g{color:#7ee8a8}
.h-item-v.r{color:#f09090}
.h-item-v.b{color:#90c8f0}

/* ── Month scroller ── */
.mscroll{display:flex;gap:6px;padding:4px 15px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mscroll::-webkit-scrollbar{display:none}
.mchip{flex-shrink:0;padding:5px 12px;border-radius:16px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);cursor:pointer;transition:all .15s}
.mchip.on{background:var(–acc);border-color:var(–acc);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── KK summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 15px;margin-top:2px}
.kk-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:11px 12px;position:relative}
.kk-card::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.cult::before{background:var(–cult)}
.kk-card.unex::before{background:var(–unex)}
.kk-l{font-size:9.5px;color:var(–t3);letter-spacing:.6px;text-transform:uppercase;margin-bottom:4px}
.kk-v{font-family:var(–fm);font-size:16px;font-weight:500;color:var(–t1)}
.kk-s{font-size:10px;color:var(–t3);margin-top:2px}

/* ── Transaction list ── */
.tx-grp-hdr{font-size:10.5px;color:var(–t3);padding:10px 3px 4px;font-family:var(–fm);letter-spacing:.5px}
.tx-wrap{position:relative;border-radius:var(–rs);margin-bottom:5px;overflow:hidden}
.tx-del-bg{position:absolute;right:0;top:0;bottom:0;width:75px;background:rgba(155,47,37,.13);display:flex;align-items:center;justify-content:center;color:var(–neg);font-size:17px}
.tx-row{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);cursor:pointer;position:relative;overflow:hidden;transition:border-color .15s;will-change:transform}
.tx-row::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-row.needs::before{background:var(–needs)}
.tx-row.wants::before{background:var(–wants)}
.tx-row.cult::before{background:var(–cult)}
.tx-row.unex::before{background:var(–unex)}
.tx-row.income::before{background:var(–inc)}
.tx-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.tx-row.needs .tx-ico{background:var(–needs-bg)}
.tx-row.wants .tx-ico{background:var(–wants-bg)}
.tx-row.cult .tx-ico{background:var(–cult-bg)}
.tx-row.unex .tx-ico{background:var(–unex-bg)}
.tx-row.income .tx-ico{background:var(–inc-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–t1)}
.tx-sub{font-size:10.5px;color:var(–t3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-right{text-align:right;flex-shrink:0}
.tx-amt{font-family:var(–fm);font-size:13.5px;font-weight:500;color:var(–t1);white-space:nowrap}
.tx-row.income .tx-amt{color:var(–inc)}
.tx-date-sub{font-size:9.5px;color:var(–t3);margin-top:1px;font-family:var(–fm)}

/* ── FAB ── */
.fab{position:fixed;bottom:calc(var(–tab) + var(–sb) + 13px);right:calc(50% - 215px + 13px);width:52px;height:52px;border-radius:15px;background:var(–acc);border:none;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 5px 18px rgba(160,82,26,.38);display:flex;align-items:center;justify-content:center;transition:all .18s;z-index:100}
.fab:active{transform:scale(.9)}

/* ── Budget vs Actual ── */
.bvsa{width:100%;border-collapse:collapse;table-layout:fixed}
.bvsa th{padding:7px 7px;color:var(–t3);font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);text-align:right;background:var(–bg2);white-space:nowrap}
.bvsa th:first-child{text-align:left;width:30%}
.bvsa th:nth-child(2){width:17%}
.bvsa th:nth-child(3){width:17%}
.bvsa th:nth-child(4){width:36%}
.bvsa td{padding:8px 7px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;vertical-align:middle}
.bvsa td:first-child{text-align:left;font-family:var(–fn);font-size:12px;font-weight:500}
.bvsa tr:last-child td{border-bottom:none}
.bvsa .tot td{background:var(–bg2);border-top:1.5px solid var(–b2);font-weight:700;border-bottom:none}
.kk-name{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:500}
.kk-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.dv{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dv-a{font-size:11px;font-weight:600;font-family:var(–fm);white-space:nowrap}
.dv-p{font-size:9.5px;font-family:var(–fm);white-space:nowrap}
.dv.ov .dv-a,.dv.ov .dv-p{color:var(–over)}
.dv.un .dv-a,.dv.un .dv-p{color:var(–under)}
.dv.ze .dv-a,.dv.ze .dv-p{color:var(–t3)}

/* ── Budget edit ── */
.be-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–b1)}
.be-row:last-of-type{border-bottom:none}
.be-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.be-lbl{flex:1;font-size:13px;font-weight:500}
.be-inp{width:95px;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13.5px;padding:7px 9px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.be-inp:focus{border-color:var(–acc)}

/* ── Bar+Line chart ── */
.chart-lg{display:flex;gap:10px;padding:6px 2px 0;flex-wrap:wrap}
.clg-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–t2)}
.clg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.clg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}

/* ── Analytics ── */
.ac-ctrl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.ac-stat-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}
.ac-stat{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:9px 8px;text-align:center}
.ac-sl{font-size:9px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.ac-sv{font-family:var(–fm);font-size:12.5px;font-weight:600;color:var(–t1)}
.ac-sv.pos{color:var(–pos)}
.ac-sv.neg{color:var(–neg)}

/* ── Pie chart ── */
.pie-sec{display:flex;align-items:flex-start;gap:12px}
.pie-wr{position:relative;flex-shrink:0;width:110px;height:110px}
.pie-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
.pie-ca{font-family:var(–fm);font-size:10.5px;font-weight:600;color:var(–t1);line-height:1.2}
.pie-cl{font-size:8.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.pie-lgnd{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;padding-top:4px}
.pie-lr{display:flex;align-items:center;gap:5px;min-width:0}
.pie-ld{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.pie-ln{flex:1;font-size:11px;color:var(–t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-lp{font-family:var(–fm);font-size:10px;color:var(–t3);flex-shrink:0;margin-left:3px}
.pie-la{font-family:var(–fm);font-size:9.5px;color:var(–t3);flex-shrink:0}

/* ── Net table ── */
.nt{width:100%;border-collapse:collapse;font-size:11.5px}
.nt th{padding:7px 8px;color:var(–t3);font-size:9px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);background:var(–bg2);text-align:right;white-space:nowrap}
.nt th:first-child{text-align:left}
.nt td{padding:8px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;white-space:nowrap}
.nt td:first-child{text-align:left;font-family:var(–fn);font-size:11.5px;font-weight:500}
.nt tr:last-child td{border-bottom:none}
.nt .hi td{background:rgba(160,82,26,.05);font-weight:700}
.pos{color:var(–pos)}.neg{color:var(–neg)}

/* ── Bar chart ── */
.br-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.br-l{font-size:11px;width:90px;flex-shrink:0;color:var(–t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.br-tr{flex:1;height:7px;background:var(–bg3);border-radius:3px;overflow:hidden}
.br-f{height:100%;border-radius:3px;transition:width .45s cubic-bezier(.34,1.56,.64,1)}
.br-v{font-family:var(–fm);font-size:10.5px;color:var(–t2);width:58px;text-align:right;flex-shrink:0}

/* ── Overlay / Sheet ── */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);width:100%;max-width:430px;background:var(–card);border-radius:20px 20px 0 0;border:1px solid var(–b2);border-bottom:none;z-index:201;transition:transform .3s cubic-bezier(.32,.72,0,1);max-height:92vh;display:flex;flex-direction:column;padding-bottom:var(–sb)}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sh-hdl{width:32px;height:4px;background:var(–bg4);border-radius:2px;margin:10px auto 0;flex-shrink:0}
.sh-hdr{padding:14px 17px 11px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(–b1)}
.sh-ttl{font-family:var(–fs);font-size:16px;font-weight:700;color:var(–t1)}
.sh-x{width:26px;height:26px;border-radius:50%;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.sh-body{flex:1;overflow-y:auto;padding:14px 17px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:14px}
.flbl{font-size:10px;color:var(–t3);letter-spacing:.9px;text-transform:uppercase;margin-bottom:6px;display:block;font-family:var(–fm)}
.fi,.fse{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:14px;padding:10px 12px;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .18s;user-select:text;-webkit-user-select:text}
.fi:focus,.fse:focus{border-color:var(–acc)}
.fi::placeholder{color:var(–t3)}
.fse{cursor:pointer;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.fa-wr{display:flex;align-items:center;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);overflow:hidden;transition:border-color .18s}
.fa-wr:focus-within{border-color:var(–acc)}
.fa-cur{padding:10px 7px 10px 12px;font-family:var(–fm);font-size:13px;color:var(–t3);flex-shrink:0}
.fa-inp{flex:1;background:none;border:none;color:var(–t1);font-family:var(–fm);font-size:18px;font-weight:500;padding:9px 12px 9px 0;outline:none;user-select:text;-webkit-user-select:text}
.fa-inp::placeholder{color:var(–t3);font-size:18px}

/* ── Type pills ── */
.pills{display:flex;gap:6px;flex-wrap:wrap}
.pill{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;border:1.5px solid;cursor:pointer;transition:all .15s}
.pill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.pill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.pill[data-t=“cult”]{border-color:var(–cult);color:var(–cult)}
.pill[data-t=“unex”]{border-color:var(–unex);color:var(–unex)}
.pill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.pill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.pill.on[data-t=“cult”]{background:var(–cult);color:#fff}
.pill.on[data-t=“unex”]{background:var(–unex);color:#fff}

/* ── Calendar ── */
.dbtn{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13px;padding:10px 12px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:border-color .18s}
.dbtn:active{border-color:var(–acc)}
.cal{background:var(–bg2);border:1px solid var(–b2);border-radius:var(–r);padding:12px 10px;margin-top:6px;display:none;width:100%}
.cal.on{display:block}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.cal-nv{width:30px;height:30px;border-radius:7px;background:var(–bg3);border:1px solid var(–b1);color:var(–t1);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cal-nv:active{transform:scale(.88)}
.cal-my{font-family:var(–fs);font-size:14px;font-weight:700;color:var(–t1)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:31px;gap:2px}
.cal-dn{display:flex;align-items:center;justify-content:center;font-size:9.5px;color:var(–t3);letter-spacing:.3px;font-family:var(–fm);height:22px}
.cal-d{display:flex;align-items:center;justify-content:center;font-size:12.5px;border-radius:7px;cursor:pointer;transition:all .12s;color:var(–t1)}
.cal-d:not(.emp):hover{background:var(–bg4)}
.cal-d.tod{color:var(–acc);font-weight:700}
.cal-d.sel{background:var(–acc);color:#fff;font-weight:700}
.cal-d.emp{pointer-events:none}
.cal-d:active:not(.emp){transform:scale(.86)}

/* ── Buttons ── */
.btn{width:100%;padding:13px;border-radius:var(–rs);background:var(–acc);border:none;color:#fff;font-family:var(–fn);font-size:14.5px;font-weight:600;cursor:pointer;transition:all .18s;margin-top:4px}
.btn:active{transform:scale(.97);opacity:.9}
.btn.inc{background:var(–inc);color:#fff}
.btn.dng{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25);margin-top:8px}
.edit-banner{background:rgba(160,82,26,.08);border:1px solid rgba(160,82,26,.2);border-radius:var(–rs);padding:7px 10px;margin-bottom:11px;font-size:11.5px;color:var(–acc);display:flex;align-items:center;gap:6px}

/* ── Category manage ── */
.cm-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(–b1)}
.cm-r:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-n{font-size:13px;font-weight:500}
.cm-t{font-size:10.5px;color:var(–t3);margin-top:1px}
.cm-del{width:26px;height:26px;border-radius:7px;background:rgba(155,47,37,.1);border:none;color:var(–neg);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add-r{display:flex;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(–b1)}
.add-i{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:13px;padding:8px 10px;outline:none;user-select:text;-webkit-user-select:text}
.add-i:focus{border-color:var(–acc)}
.add-b{padding:8px 12px;background:var(–acc);border:none;border-radius:var(–rs);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.add-b.inc{background:var(–inc)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(–b1);transition:background .12s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.si-t{flex:1}
.si-title{font-size:13.5px;font-weight:500}
.si-sub{font-size:11px;color:var(–t3);margin-top:1px}
.si-arr{color:var(–t3);font-size:13px}

/* ── Import ── */
.it-tog{display:flex;gap:6px;margin-bottom:12px}
.itb{flex:1;padding:8px;border-radius:var(–rs);border:1.5px solid var(–b2);background:none;color:var(–t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;font-family:var(–fn)}
.itb.exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itb.inc{border-color:var(–inc);color:var(–inc);background:var(–inc-bg)}
.uz{border:2px dashed var(–b2);border-radius:var(–r);padding:22px 14px;text-align:center;cursor:pointer;transition:all .15s;margin-bottom:12px}
.uz:active,.uz.hov{border-color:var(–acc);background:rgba(160,82,26,.04)}
.uz-ico{font-size:26px;margin-bottom:7px}
.uz-t{font-size:13px;color:var(–t2);line-height:1.4}
.uz-s{font-size:11px;color:var(–t3);margin-top:4px}
.cm-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.cml{font-size:11.5px;color:var(–t2);width:80px;flex-shrink:0}
.csel{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-size:12px;padding:6px 8px;outline:none;appearance:none;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.csel:focus{border-color:var(–acc)}
.prev-b{background:var(–bg2);border:1px solid var(–b1);border-radius:var(–rs);padding:10px 12px;margin-bottom:10px;display:none}
.prev-b.on{display:block}
.prev-r{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(–b1);font-size:11px}
.prev-r:last-child{border-bottom:none}
.prev-dt{font-family:var(–fm);color:var(–t3);flex-shrink:0;width:72px;font-size:10.5px}
.prev-de{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prev-am{font-family:var(–fm);font-weight:500;flex-shrink:0}
.prev-am.ea{color:var(–wants)}
.prev-am.ia{color:var(–inc)}
.p-stats{display:flex;gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(–b1)}
.pst{flex:1;text-align:center}
.pst-v{font-family:var(–fm);font-size:14px;font-weight:600}
.pst-l{font-size:9.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.4px;margin-top:2px}

/* ── Toast ── */
.toast{position:fixed;top:calc(var(–hdr) + var(–st) + 8px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(–t1);border-radius:16px;padding:8px 17px;font-size:12px;font-weight:500;z-index:500;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap;max-width:88vw;color:var(–tinv)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–pos)}
.toast.err{background:var(–neg)}
.toast.inf{background:var(–gold)}

/* ── Confirm ── */
.cf{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .2s}
.cf.on{pointer-events:all;opacity:1}
.cf-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.cf-box{position:relative;background:var(–card);border:1px solid var(–b2);border-radius:18px 18px 0 0;width:100%;max-width:430px;padding:20px 17px calc(17px + var(–sb));transform:translateY(100%);transition:transform .25s cubic-bezier(.32,.72,0,1)}
.cf.on .cf-box{transform:translateY(0)}
.cf-t{font-family:var(–fs);font-size:15px;font-weight:700;margin-bottom:5px}
.cf-s{font-size:12.5px;color:var(–t2);line-height:1.5;margin-bottom:16px}
.cf-acts{display:flex;gap:8px}
.cfb{flex:1;padding:12px;border-radius:var(–rs);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:var(–fn)}
.cfb-c{background:var(–bg3);color:var(–t2)}
.cfb-d{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25)}

/* ── Empty ── */
.empty{text-align:center;padding:40px 16px;color:var(–t3)}
.empty-ico{font-size:34px;margin-bottom:10px}
.empty-txt{font-size:13px;line-height:1.6}
</style>

</head>
<body>
<div id="app">

<!-- HEADER -->

<div class="hdr">
  <div class="header-title hdr-title">家計簿 <em>Kakeibo</em></div>
  <div class="hdr-pill" id="hdrPill" onclick="goToday()">Today</div>
</div>

<!-- CONTENT -->

<div class="content" id="contentArea">

  <!-- ═══ JOURNAL PAGE ═══ -->

  <div class="page on" id="pg-journal">
    <div class="hero" id="heroCard">
      <div class="h-eye">Net Position · <span id="hLbl">—</span></div>
      <div class="h-net" id="hNet">S$ 0.00</div>
      <div class="h-row">
        <div class="h-item"><div class="h-item-l">Income</div><div class="h-item-v g" id="hInc">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Expenses</div><div class="h-item-v r" id="hExp">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Exp</div><div class="h-item-v r" id="hYTDE">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="mScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Kakeibo Breakdown</div>
      <div class="kk-grid">
        <div class="kk-card needs"><div class="kk-l">🏠 Needs</div><div class="kk-v" id="kkN">0.00</div><div class="kk-s" id="kkNc">0 items</div></div>
        <div class="kk-card wants"><div class="kk-l">✨ Wants</div><div class="kk-v" id="kkW">0.00</div><div class="kk-s" id="kkWc">0 items</div></div>
        <div class="kk-card cult"><div class="kk-l">📚 Culture</div><div class="kk-v" id="kkC">0.00</div><div class="kk-s" id="kkCc">0 items</div></div>
        <div class="kk-card unex"><div class="kk-l">⚡ Unexpected</div><div class="kk-v" id="kkU">0.00</div><div class="kk-s" id="kkUc">0 items</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:14px;padding-bottom:72px">
      <div class="s-ttl">Expense Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="txList"></div>
    </div>
  </div>

  <!-- ═══ BUDGET PAGE ═══ -->

  <div class="page" id="pg-budget">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Budget vs Actual</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="bYearSel"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="bMonthSel"></select>
        <div class="mchip" onclick="openSheet('budgetEditSh')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants);font-size:11px;padding:5px 10px">✏️ Set Budget</div>
      </div>
      <div class="card">
        <table class="bvsa">
          <thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Deviation</th></tr></thead>
          <tbody id="bvsaBody"></tbody>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:15px;padding-bottom:72px">
      <div class="s-ttl">Monthly Budget vs Actual</div>
      <div class="card" style="padding:13px 11px 10px">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="chart-lg" id="bvaLg"></div>
      </div>
    </div>
  </div>

  <!-- ═══ ANALYTICS PAGE ═══ -->

  <div class="page" id="pg-analytics">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Period</div>
      <div class="ac-ctrl">
        <div class="seg">
          <button class="segb on" id="acBtnM" onclick="setAcMode('month')">Monthly</button>
          <button class="segb" id="acBtnA" onclick="setAcMode('accum')">Accumulated</button>
        </div>
        <select class="sel" id="acYear"></select>
        <select class="sel" id="acMon"></select>
      </div>
      <div style="font-size:10.5px;color:var(--t3);font-family:var(--fm);padding:3px 2px 8px" id="acLblRow">—</div>
      <div class="ac-stat-g">
        <div class="ac-stat"><div class="ac-sl">Income</div><div class="ac-sv pos" id="acInc">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Expenses</div><div class="ac-sv neg" id="acExp">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Net</div><div class="ac-sv" id="acNet">0.00</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Expense Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="ePieSvg"></svg><div class="pie-ctr" id="ePieCtr"></div></div>
          <div class="pie-lgnd" id="ePieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Income Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="iPieSvg"></svg><div class="pie-ctr" id="iPieCtr"></div></div>
          <div class="pie-lgnd" id="iPieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Monthly Net Position</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="ntYearSel" onchange="renderNetTable()"></select>
      </div>
      <div class="card" style="overflow:auto">
        <table class="nt" id="ntTbl">
          <thead><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th><th>Exp/Inc%</th></tr></thead>
          <tbody id="ntBody"></tbody>
          <tfoot><tr id="ntFoot"><td colspan="5" style="padding:7px 8px;font-size:10.5px;color:var(--t3);text-align:center;font-style:italic;font-family:var(--fn)">Full year summary</td></tr></tfoot>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Spending by Category <span style="font-size:9.5px;color:var(--t3);font-family:var(--fm);font-weight:400">— follows period above</span></div>
      <div class="card" style="padding:12px 11px"><div id="catBars"></div></div>
    </div>
  </div>

  <!-- ═══ INCOME PAGE ═══ -->

  <div class="page" id="pg-income">
    <div class="hero" style="background:linear-gradient(135deg,#162a20 0%,#1a3228 100%);border-color:rgba(37,107,71,.25)">
      <div class="h-eye" style="color:rgba(126,232,168,.4)">Total Income · <span id="iLbl">—</span></div>
      <div class="h-net pos" id="hIncT">S$ 0.00</div>
      <div class="h-row" style="border-color:rgba(126,232,168,.1)">
        <div class="h-item"><div class="h-item-l">Active</div><div class="h-item-v g" id="hAct">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Passive</div><div class="h-item-v b" id="hPas">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Inc</div><div class="h-item-v g" id="hIYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hINYTD">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="iMScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Income by Category</div>
      <div class="card" style="padding:12px 11px"><div id="incBars"></div></div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Income Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="incTxList"></div>
    </div>
  </div>

  <!-- ═══ SETTINGS PAGE ═══ -->

  <div class="page" id="pg-settings">
    <div class="s"><div class="s-ttl" style="padding-top:8px">Manage</div></div>
    <div class="card" style="margin:0 15px">
      <div class="si" onclick="openSheet('catSh')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-t"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('incCatSh')"><div class="si-ico" style="background:var(--inc-bg)">💼</div><div class="si-t"><div class="si-title">Income Categories</div><div class="si-sub">Active / passive types</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('budgetEditSh')"><div class="si-ico" style="background:var(--unex-bg)">🎯</div><div class="si-t"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set per-month Kakeibo budgets</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('importSh')"><div class="si-ico" style="background:var(--cult-bg)">📂</div><div class="si-t"><div class="si-title">Import Statement</div><div class="si-sub">CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('divSh')"><div class="si-ico" style="background:var(--pass-bg)">📈</div><div class="si-t"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-t"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="document.getElementById('backupIn').click()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-t"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
    </div>
    <div class="s" style="margin-top:16px">
      <div class="s-ttl">Kakeibo Philosophy</div>
      <div class="card" style="margin:0;padding:12px 13px">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5">
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport, insurance</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment, travel</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--cult);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, wellness, personal growth</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--unex);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical, one-off costs</div></div>
        </div>
      </div>
    </div>
    <div style="text-align:center;padding:18px;font-family:var(--fs);font-style:italic;font-size:11.5px;color:var(--t3)">家計簿 · Your personal money journal · v7.0</div>
  </div>

</div><!-- /content -->

<!-- TAB BAR -->

<div class="tabbar">
  <div class="ti on" id="tab-journal" onclick="goTab('journal')"><div class="ti-ico">📔</div><div class="ti-lbl">Journal</div></div>
  <div class="ti" id="tab-budget" onclick="goTab('budget')"><div class="ti-ico">🎯</div><div class="ti-lbl">Budget</div></div>
  <div class="ti" id="tab-analytics" onclick="goTab('analytics')"><div class="ti-ico">📊</div><div class="ti-lbl">Analytics</div></div>
  <div class="ti" id="tab-income" onclick="goTab('income')"><div class="ti-ico">💰</div><div class="ti-lbl">Income</div></div>
  <div class="ti" id="tab-settings" onclick="goTab('settings')"><div class="ti-ico">⚙️</div><div class="ti-lbl">More</div></div>
</div>
</div><!-- /app -->

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<div class="toast" id="toast"></div>
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM -->

<div class="cf" id="cfDlg">
  <div class="cf-bg" onclick="closeCf()"></div>
  <div class="cf-box">
    <div class="cf-t" id="cfT">Delete entry?</div>
    <div class="cf-s" id="cfS">This action cannot be undone.</div>
    <div class="cf-acts"><button class="cfb cfb-c" onclick="closeCf()">Cancel</button><button class="cfb cfb-d" id="cfOk">Delete</button></div>
  </div>
</div>

<!-- ADD/EDIT EXPENSE -->

<div class="sheet" id="expSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="expShT">Add Expense</div><button class="sh-x" onclick="closeSheet('expSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="expBnr" style="display:none">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDT">Today</span></button>
      <div class="cal" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur">S$</div><input class="fa-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="expCat"></select></div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="pills" id="expPills">
        <div class="pill" data-t="needs" onclick="pickT(this,'needs')">🏠 Needs</div>
        <div class="pill" data-t="wants" onclick="pickT(this,'wants')">✨ Wants</div>
        <div class="pill" data-t="cult" onclick="pickT(this,'cult')">📚 Culture</div>
        <div class="pill" data-t="unex" onclick="pickT(this,'unex')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="expNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn" id="expSaveB" onclick="saveExp()">Save Expense</button>
    <button class="btn dng" id="expDelB" style="display:none" onclick="delExp()">🗑 Delete</button>
  </div>
</div>

<!-- ADD/EDIT INCOME -->

<div class="sheet" id="incSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="incShT" style="color:var(--inc)">Add Income</div><button class="sh-x" onclick="closeSheet('incSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="incBnr" style="display:none;border-color:rgba(37,107,71,.25);background:var(--inc-bg);color:var(--inc)">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDT">Today</span></button>
      <div class="cal" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur" style="color:var(--inc)">S$</div><input class="fa-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--inc)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="incCat"></select></div>
    <div class="fg"><label class="flbl">Income Type</label><select class="fse" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select></div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="incNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn inc" id="incSaveB" onclick="saveInc()">Save Income</button>
    <button class="btn dng" id="incDelB" style="display:none" onclick="delInc()">🗑 Delete</button>
  </div>
</div>

<!-- BUDGET EDIT -->

<div class="sheet" id="budgetEditSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">🎯 Set Budget</div><button class="sh-x" onclick="closeSheet('budgetEditSh')">✕</button></div>
  <div class="sh-body">
    <div class="fg" style="margin-bottom:10px">
      <label class="flbl">Month</label>
      <select class="fse" id="budMSel" onchange="renderBudgetEditBody(this.value)"></select>
    </div>
    <p style="font-size:12px;color:var(--t2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category. Saves per month independently.</p>
    <div id="budEditBody"></div>
    <button class="btn" style="margin-top:13px" onclick="saveBudget()">Save Budget</button>
  </div>
</div>

<!-- EXPENSE CATEGORIES -->

<div class="sheet" id="catSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl">Expense Categories</div><button class="sh-x" onclick="closeSheet('catSh')">✕</button></div><div class="sh-body" id="catBody"></div></div>

<!-- INCOME CATEGORIES -->

<div class="sheet" id="incCatSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl" style="color:var(--inc)">Income Categories</div><button class="sh-x" onclick="closeSheet('incCatSh')">✕</button></div><div class="sh-body" id="incCatBody"></div></div>

<!-- IMPORT -->

<div class="sheet" id="importSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">Import Statement</div><button class="sh-x" onclick="closeSheet('importSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Upload a CSV or Excel (.xlsx) bank / card statement. Map the columns, then import.</p>
    <div class="it-tog"><button class="itb exp" id="itE" onclick="setIT('expense')">💸 Expenses</button><button class="itb" id="itI" onclick="setIT('income')">💰 Income</button></div>
    <div class="uz" id="upZ" onclick="document.getElementById('stmtF').click()" ondragover="event.preventDefault();this.classList.add('hov')" ondragleave="this.classList.remove('hov')" ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div><div class="uz-t">Tap to choose file<br><span style="color:var(--t3)">or drag & drop</span></div><div class="uz-s">CSV · XLSX · DBS · OCBC · UOB formats</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="s-ttl" style="padding:0 0 8px">Map Columns</div>
      <div class="cm-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="cm-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="cm-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="cm-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto-detect)</option></select></div>
      <div class="prev-b" id="prevB">
        <div style="font-size:10.5px;font-weight:600;color:var(--t2);letter-spacing:.5px;text-transform:uppercase;margin-bottom:6px">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="p-stats"><div class="pst"><div class="pst-v" id="stR">—</div><div class="pst-l">Rows</div></div><div class="pst"><div class="pst-v" id="stT">—</div><div class="pst-l">Total S$</div></div><div class="pst"><div class="pst-v" id="stS">—</div><div class="pst-l">Skipped</div></div></div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fse" id="impDef"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- DIVIDENDS -->

<div class="sheet" id="divSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" style="color:var(--pass)">📈 Pull Dividends</div><button class="sh-x" onclick="closeSheet('divSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Paste InvestTracker dividend data (Date, Ticker, Amount per line) or upload the CSV export.</p>
    <div class="fg"><label class="flbl">Paste Data</label><textarea class="fi" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00"></textarea></div>
    <div style="text-align:center;margin:4px 0;font-size:11px;color:var(--t3)">— or —</div>
    <div class="uz" onclick="document.getElementById('divF').click()" style="padding:14px"><div class="uz-t">Upload InvestTracker CSV export</div></div>
    <div class="fg" style="margin-top:11px"><label class="flbl">Income Category</label><select class="fse" id="divCat"></select></div>
    <button class="btn" onclick="importDivs()">Import Dividends</button>
  </div>
</div>

<!-- Hidden inputs -->

<input type="file" id="stmtF" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divF"  accept=".csv,.txt"       style="display:none" onchange="handleDivF(event)"/>
<input type="file" id="backupIn" accept=".json"         style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   SERVICE WORKER — CACHE-BUSTING (inline, no external file)
   Uses channel messaging to force-refresh cached pages
═══════════════════════════════════════════════════ */
const SW_VERSION = 'kakeibo-v7.0';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    // When a new SW is found, skip waiting and reload
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          nw.postMessage({type:'SKIP_WAITING'});
        }
      });
    });
  }).catch(()=>{});
  // Reload when new SW takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!sessionStorage.getItem('sw_reloading')) {
      sessionStorage.setItem('sw_reloading','1');
      location.reload();
    }
  });
}

/* ═══════════════════════════════════════════════════
   DATA STORE  — key stays 'kakeibo_v4' to preserve user data
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EC = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'cult'},
  {id:'c11',name:'Self-Care',type:'cult'},{id:'c12',name:'Gym / Wellness',type:'cult'},
  {id:'c13',name:'Medical',type:'unex'},{id:'c14',name:'Repairs',type:'unex'},
  {id:'c15',name:'Tax',type:'unex'},
];
const DEF_IC = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BGT = {needs:2000,wants:800,cult:300,unex:500};

function loadDB() {
  try {
    const r = localStorage.getItem(SKEY);
    if (r) {
      const d = JSON.parse(r);
      // Migrate old type keys (culture→cult, unexpected→unex)
      const migrate = t => t==='culture'?'cult':t==='unexpected'?'unex':t;
      if (d.transactions) d.transactions.forEach(t=>{t.type=migrate(t.type);});
      if (d.expCats) d.expCats.forEach(c=>{c.type=migrate(c.type);});
      return d;
    }
  } catch(e) {}
  return {transactions:[],income:[],expCats:DEF_EC,incCats:DEF_IC,budgets:{...DEF_BGT},budgetsByMonth:{}};
}
function saveDB() { localStorage.setItem(SKEY, JSON.stringify(DB)); }
let DB = loadDB();
if (!DB.budgets) DB.budgets={...DEF_BGT};
if (!DB.budgetsByMonth) DB.budgetsByMonth={};
if (!DB.expCats) DB.expCats=DEF_EC;
if (!DB.incCats) DB.incCats=DEF_IC;

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calSt={};
let expKT='', editEId=null, editIId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];
let acMode='month';

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const N2 = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fS  = n => 'S$ '+N2(Math.abs(n));
const mk  = d => d.slice(0,7);
const yr  = d => d.slice(0,4);
const mlbl= k => { const [y,m]=k.split('-'); return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'}); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const EC  = id => DB.expCats.find(c=>c.id===id)||null;
const IC  = id => DB.incCats.find(c=>c.id===id)||null;
const KI  = {needs:'🏠',wants:'✨',cult:'📚',unex:'⚡'};
const KC  = {needs:'#3d6b5f',wants:'#a0521a',cult:'#5f4a8f',unex:'#8a6a18'};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dstr= d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pDS = s => { const [y,m,d]=s.split('-'); return new Date(+y,+m-1,+d); };
const fDD = d => d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function allMonths() {
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  const n=new Date(); s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);
  return [...s].sort().reverse();
}
function allYears() {
  const s=new Set(allMonths().map(m=>yr(m)));
  return [...s].sort().reverse();
}
function monthsForYear(y) {
  return allMonths().filter(m=>m.startsWith(y));
}
function ensureSel() {
  const ms=allMonths();
  if (!selMonth||!ms.includes(selMonth)) {
    const n=new Date(); const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function ytdMs() { const y=new Date().getFullYear().toString(); return allMonths().filter(m=>m.startsWith(y)); }
function ytdE() { return DB.transactions.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0); }
function ytdI() { return DB.income.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0); }

function getBudget(monthKey) {
  const bm=DB.budgetsByMonth&&DB.budgetsByMonth[monthKey];
  if(bm){const{_cats,...clean}=bm; return clean;} // strip per-cat data
  return DB.budgets||DEF_BGT;
}

/* ── Year/Month dropdown builder ── */
function buildYMSels(yearId, monthId, defaultMonth, onchange) {
  const yrs=allYears();
  const ySel=document.getElementById(yearId);
  const mSel=document.getElementById(monthId);
  if (!ySel||!mSel) return;
  const curY=defaultMonth?yr(defaultMonth):yrs[0];
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function rebuildMonths() {
    const y=ySel.value;
    const ms=monthsForYear(y);
    const curM=defaultMonth&&mk(defaultMonth).startsWith(y)?mk(defaultMonth):ms[0]||`${y}-01`;
    mSel.innerHTML=ms.length?ms.map(m=>`<option value="${m}"${m===curM?' selected':''}>${mlbl(m)}</option>`).join(''):`<option value="${y}-01">No data</option>`;
    if(onchange) onchange();
  }
  ySel.onchange=()=>{rebuildMonths();};
  mSel.onchange=()=>{if(onchange)onchange();};
  rebuildMonths();
}
function getSelMonth(yearId, monthId) {
  const mSel=document.getElementById(monthId);
  return mSel?mSel.value:selMonth;
}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t) {
  activeTab=t;
  document.querySelectorAll('.ti').forEach(el=>el.classList.remove('on'));
  document.getElementById('tab-'+t).classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('pg-'+t).classList.add('on');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--inc)';fab.style.boxShadow='0 5px 18px rgba(37,107,71,.35)';}
    else{fab.style.background='var(--acc)';fab.style.boxShadow='0 5px 18px rgba(160,82,26,.38)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIId=null;openSheet('incSh');}
  else{editEId=null;openSheet('expSh');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureSel();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'Today';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics') renderAnalytics();
  if(activeTab==='income')    renderIncome();
}
function goToday(){
  const n=new Date(); selMonth=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  renderAll();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=allMonths(); ensureSel();
  ['mScroll','iMScroll'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
    // Scroll active chip into view
    const active=el.querySelector('.mchip.on');
    if(active) setTimeout(()=>active.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),50);
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureSel();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;
  document.getElementById('hLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('hNet');
  hn.textContent=(net<0?'−':'')+fS(net);
  hn.className='h-net '+(net>=0?'pos':'neg');
  document.getElementById('hInc').textContent=N2(totI);
  document.getElementById('hExp').textContent=N2(totE);
  document.getElementById('hYTD').textContent=N2(ytdI()-ytdE());
  document.getElementById('hYTDE').textContent=N2(ytdE());
  ['needs','wants','cult','unex'].forEach(t=>{
    const its=txns.filter(x=>{const c=EC(x.catId);return c&&c.type===t;});
    const sum=its.reduce((s,i)=>s+i.amount,0);
    const map={needs:'N',wants:'W',cult:'C',unex:'U'};
    document.getElementById('kk'+map[t]).textContent=N2(sum);
    document.getElementById('kk'+map[t]+'c').textContent=its.length+' item'+(its.length!==1?'s':'');
  });
  renderTxList('txList',txns,false);
}

/* ── Generic transaction list renderer ── */
function renderTxList(cid, txns, isInc) {
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  // Group by date
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    const dlbl=d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short'});
    g.innerHTML=`<div class="tx-grp-hdr">${dlbl}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml,kcls;
      if(isInc){
        const cat=IC(tx.catId); type='income'; ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active Income':'Passive Income');
        amtHtml=`+${N2(tx.amount)}`;kcls='income';
      }else{
        const cat=EC(tx.catId); kcls=cat?cat.type:'needs';
        ico=KI[kcls]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(kcls==='needs'?'Needs':kcls==='wants'?'Wants':kcls==='cult'?'Culture':'Unexpected');
        amtHtml=`−${N2(tx.amount)}`;
      }
      const did=isInc?`i-${tx.id}`:`e-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-row ${kcls}" id="${did}"
             ontouchstart="swS(event,'${did}')" ontouchmove="swM(event,'${did}')" ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amt">${amtHtml}</div>
          </div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureSel();
  // Init year/month selects if not done
  buildYMSels('bYearSel','bMonthSel',selMonth,()=>{
    const m=getSelMonth('bYearSel','bMonthSel');
    renderBvsaTable(m); renderBvaChart(m);
  });
  const m=getSelMonth('bYearSel','bMonthSel')||selMonth;
  renderBvsaTable(m);
  renderBvaChart(m);
}

function renderBvsaTable(monthKey){
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const types=['needs','wants','cult','unex'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'};
  let totB=0,totA=0;
  const tbody=document.getElementById('bvsaBody'); tbody.innerHTML='';
  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgt[type])||0;
    const dev=act-bv; const pct=bv>0?(dev/bv*100):null;
    totB+=bv; totA+=act;
    const cls=dev>0?'ov':dev<0?'un':'ze';
    const sign=dev>=0?'+':'−';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="kk-name"><div class="kk-dot" style="background:${KC[type]}"></div>${labels[type]}</div></td>
      <td>${bv>0?N2(bv):'—'}</td>
      <td style="color:${act>bv&&bv>0?'var(--over)':'inherit'}">${N2(act)}</td>
      <td><div class="dv ${cls}">
        <span class="dv-a">${bv>0?sign+N2(Math.abs(dev)):'—'}</span>
        <span class="dv-p">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });
  const tdev=totA-totB; const tpct=totB>0?(tdev/totB*100):null;
  const tcls=tdev>0?'ov':tdev<0?'un':'ze';
  const tr=document.createElement('tr'); tr.className='tot';
  tr.innerHTML=`<td>Total</td><td>${totB>0?N2(totB):'—'}</td><td style="color:${tdev>0?'var(--over)':'inherit'}">${N2(totA)}</td>
    <td><div class="dv ${tcls}"><span class="dv-a">${totB>0?(tdev>=0?'+':'−')+N2(Math.abs(tdev)):'—'}</span><span class="dv-p">${tpct!==null?(tpct>=0?'+':'')+tpct.toFixed(2)+'%':'—'}</span></div></td>`;
  tbody.appendChild(tr);
}

function renderBvaChart(monthKey){
  const svg=document.getElementById('bvaSvg');
  const lg=document.getElementById('bvaLg');
  if(!svg||!lg)return;
  const types=['needs','wants','cult','unex'];
  const labels={needs:'Needs',wants:'Wants',cult:'Culture',unex:'Unexpect.'};
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const acts=types.map(t=>txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===t;}).reduce((s,x)=>s+x.amount,0));
  const bgts=types.map(t=>parseFloat(bgt[t])||0);
  const maxV=Math.max(...acts,...bgts,1);
  const W=310,H=150,PAD={t:10,r:8,b:30,l:40};
  const iW=W-PAD.l-PAD.r,iH=H-PAD.t-PAD.b;
  const gW=iW/types.length, bW=gW*.5;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';
  [0,.25,.5,.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.12)" stroke-width=".6"/>`;
    const lv=maxV*p; const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${(parseFloat(yv)+3.5).toFixed(1)}" text-anchor="end" font-size="7.5" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".7"/>`;
  types.forEach((t,i)=>{
    const bx=PAD.l+i*gW+gW/2;
    const act=acts[i],bv=bgts[i];
    const aH=Math.max(act/maxV*iH,act>0?2:0);
    const barX=(bx-bW/2).toFixed(1), barY=(PAD.t+iH-aH).toFixed(1);
    s+=`<rect x="${barX}" y="${barY}" width="${bW.toFixed(1)}" height="${aH.toFixed(1)}" rx="3" fill="${KC[t]}" opacity=".82"/>`;
    if(aH>14) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)+aH-4).toFixed(1)}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)-2).toFixed(1)}" text-anchor="middle" font-size="7" fill="${KC[t]}" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    if(bv>0){
      const ly=(PAD.t+iH-bv/maxV*iH).toFixed(1);
      const lx1=(bx-gW*.44).toFixed(1),lx2=(bx+gW*.44).toFixed(1);
      s+=`<line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${KC[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${ly}" r="2.5" fill="${KC[t]}"/>`;
    }
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t]}</text>`;
  });
  svg.innerHTML=s;
  lg.innerHTML=`<div class="clg-item"><div class="clg-bar" style="background:rgba(107,90,68,.6)"></div>Actual</div><div class="clg-item"><div class="clg-line" style="color:rgba(107,90,68,.5)"></div>Budget</div>`+
    types.map(t=>`<div class="clg-item"><div class="clg-bar" style="background:${KC[t]};opacity:.8"></div>${labels[t]}</div>`).join('');
}

/* ── Budget edit ── */
function openBudgetEdit(){
  const msel=document.getElementById('budMSel');
  const ms=allMonths(); ensureSel();
  // Include next 3 months
  const lastMs=ms[0]||selMonth; const [ly,lm]=lastMs.split('-').map(Number);
  const future=[];
  for(let i=1;i<=3;i++){let m=lm+i,y=ly;if(m>12){m-=12;y++;}future.unshift(`${y}-${String(m).padStart(2,'0')}`);}
  const all=[...future,...ms];
  msel.innerHTML=all.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}
function renderBudgetEditBody(mKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[mKey]||{};
  const catBgts=existing._cats||{};
  const body=document.getElementById('budEditBody');
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  let html='';
  ['needs','wants','cult','unex'].forEach(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sumV=cats.reduce((s,cc)=>s+(parseFloat(catBgts[cc.id])||0),0);
    html+=`<div class="bd-kk-hdr"><div class="bd-kk-dot" style="background:${kkMeta[t].c}"></div><div class="bd-kk-ttl">${kkMeta[t].lbl}</div><div class="bd-kk-sum" id="kksum_${t}">S$ ${N2(sumV)}</div></div>`;
    cats.forEach(cat=>{
      html+=`<div class="bd-cat-row"><div class="bd-cat-name">${esc(cat.name)}</div><input class="bd-cat-inp" id="bc_${cat.id}" type="number" inputmode="decimal" value="${catBgts[cat.id]||''}" placeholder="0.00" oninput="recalcKkSum('${t}')"/></div>`;
    });
    if(!cats.length) html+=`<div style="padding:4px 0 4px 15px;font-size:11px;color:var(--t3)">No categories yet</div>`;
  });
  body.innerHTML=html;
  updateBudgetKkTotals();
}

function recalcKkSum(t){
  const cats=DB.expCats.filter(cc=>cc.type===t);
  const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
  const el=document.getElementById('kksum_'+t); if(el)el.textContent='S$ '+N2(sum);
  updateBudgetKkTotals();
}
function updateBudgetKkTotals(){
  const kkMeta={needs:{lbl:'🏠 Needs',c:'#3d6b5f'},wants:{lbl:'✨ Wants',c:'#a0521a'},cult:{lbl:'📚 Culture',c:'#5f4a8f'},unex:{lbl:'⚡ Unexpected',c:'#8a6a18'}};
  const container=document.getElementById('budKkTotals'); if(!container)return;
  container.innerHTML=['needs','wants','cult','unex'].map(t=>{
    const cats=DB.expCats.filter(cc=>cc.type===t);
    const sum=cats.reduce((s,cc)=>{const el=document.getElementById('bc_'+cc.id);return s+(el?parseFloat(el.value)||0:0);},0);
    return`<div class="kk-tot-card"><div class="kk-tot-lbl" style="color:${kkMeta[t].c}">${kkMeta[t].lbl}</div><div class="kk-tot-val">${N2(sum)}</div></div>`;
  }).join('');
}


function saveBudget(){
  const msel=document.getElementById('budMSel');
  const mKey=msel?msel.value:selMonth;
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const catBgts={};
  DB.expCats.forEach(cat=>{
    const el=document.getElementById('bc_'+cat.id);
    if(el) catBgts[cat.id]=parseFloat(el.value)||0;
  });
  const kkTotals={};
  ['needs','wants','cult','unex'].forEach(t=>{
    kkTotals[t]=DB.expCats.filter(cc=>cc.type===t).reduce((s,cc)=>s+(catBgts[cc.id]||0),0);
  });
  DB.budgetsByMonth[mKey]={...kkTotals,_cats:catBgts};
  DB.budgets={...kkTotals};
  saveDB(); closeSheet('budgetEditSh');
  renderBudget(); toast('✓ Budget saved for '+mlbl(mKey),'ok');
}


/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
function renderAnalytics(){
  buildAcSelectors();
  updateAcCharts();
  buildNtYearSel();
  renderNetTable();
}

function setAcMode(m){
  acMode=m;
  document.getElementById('acBtnM').classList.toggle('on',m==='month');
  document.getElementById('acBtnA').classList.toggle('on',m==='accum');
  updateAcCharts();
}

function buildAcSelectors(){
  const yrs=allYears(); ensureSel();
  const curY=yr(selMonth), curM=selMonth;
  const ySel=document.getElementById('acYear');
  const mSel=document.getElementById('acMon');
  if(!ySel||!mSel)return;
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function fillMons(){
    const y2=ySel.value, ms2=monthsForYear(y2);
    const prev=mSel.value;
    mSel.innerHTML=ms2.map(m=>`<option value="${m}"${m===(prev||curM)?' selected':''}>${mlbl(m)}</option>`).join('')||`<option value="${y2}-01">No data</option>`;
    mSel.onchange=()=>updateAcCharts();
  }
  ySel.onchange=()=>{fillMons();updateAcCharts();};
  fillMons();
}


function getAcMonth(){ return document.getElementById('acMon')?.value||selMonth; }

function getAcData(){
  const m=getAcMonth();
  const selY=yr(m);
  if(acMode==='month'){
    return{txns:DB.transactions.filter(t=>mk(t.date)===m),incs:DB.income.filter(t=>mk(t.date)===m),lbl:mlbl(m)};
  }
  // Accumulated: Jan of selected year → selected month
  const lo=`${selY}-01`, hi=m;
  return{
    txns:DB.transactions.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    incs:DB.income.filter(t=>yr(t.date)===selY&&mk(t.date)>=lo&&mk(t.date)<=hi),
    lbl:`Jan ${selY} → ${mlbl(m)}`
  };
}


function updateAcCharts(){
  const {txns,incs,lbl}=getAcData();
  const lblRow=document.getElementById('acLblRow');
  if(lblRow) lblRow.textContent=acMode==='month'?`Monthly: ${lbl}`:`Accumulated: ${lbl}`;
  const tE=txns.reduce((s,t)=>s+t.amount,0);
  const tI=incs.reduce((s,i)=>s+i.amount,0);
  const net=tI-tE;
  document.getElementById('acInc').textContent=N2(tI);
  document.getElementById('acExp').textContent=N2(tE);
  const nEl=document.getElementById('acNet');
  nEl.textContent=(net<0?'−':'')+N2(Math.abs(net));
  nEl.className='ac-sv '+(net>=0?'pos':'neg');
  const kk={needs:{v:0,n:'🏠 Needs',c:'#3d6b5f'},wants:{v:0,n:'✨ Wants',c:'#a0521a'},cult:{v:0,n:'📚 Culture',c:'#5f4a8f'},unex:{v:0,n:'⚡ Unexpected',c:'#8a6a18'}};
  txns.forEach(t=>{const cc=EC(t.catId);if(cc&&kk[cc.type])kk[cc.type].v+=t.amount;});
  const ePie=Object.values(kk).filter(d=>d.v>0).map(d=>({name:d.n,value:d.v,color:d.c}));
  drawPie('ePieSvg','ePieLgnd','ePieCtr',ePie,fS(tE),'Expenses');
  const iCats={},ICLRS=['#256b47','#185880','#5a6e1e','#5a3a7a','#6e3a1a','#1a5e6e'];
  incs.forEach(i=>{const cc=IC(i.catId);const n=cc?cc.name:'Other';if(!iCats[n])iCats[n]=0;iCats[n]+=i.amount;});
  const iPie=Object.entries(iCats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:ICLRS[i%ICLRS.length]}));
  drawPie('iPieSvg','iPieLgnd','iPieCtr',iPie,fS(tI),'Income');
  renderCatBarsFromData(txns);
}


function drawPie(svgId,lgndId,ctrId,data,centerAmt,centerLbl){
  const svg=document.getElementById(svgId),lg=document.getElementById(lgndId),ct=document.getElementById(ctrId);
  if(!svg||!lg||!ct)return;
  svg.innerHTML='';lg.innerHTML='';
  ct.innerHTML=`<div class="pie-ca">${centerAmt}</div><div class="pie-cl">${centerLbl}</div>`;
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    svg.innerHTML='<circle cx="55" cy="55" r="42" fill="none" stroke="rgba(139,118,90,.15)" stroke-width="14"/>';
    lg.innerHTML='<div style="color:var(--t3);font-size:11px;padding:4px">No data</div>'; return;
  }
  const cx=55,cy=55,r=42,sw=14,circ=2*Math.PI*r;
  let off=0;
  data.forEach(d=>{
    const pct=d.value/total, dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-off*circ).toFixed(3));
    svg.appendChild(c); off+=pct;
  });
  const h=document.createElementNS('http://www.w3.org/2000/svg','circle');
  h.setAttribute('cx',cx);h.setAttribute('cy',cy);h.setAttribute('r',r-sw/2-3);h.setAttribute('fill','var(--card)');
  svg.appendChild(h);
  lg.innerHTML=data.map(d=>`
    <div class="pie-lr">
      <div class="pie-ld" style="background:${d.color}"></div>
      <div class="pie-ln">${esc(d.name)}</div>
      <div class="pie-lp">${(d.value/total*100).toFixed(1)}%</div>
      <div class="pie-la">${N2(d.value)}</div>
    </div>`).join('');
}

function buildNtYearSel(){
  const yrs=allYears(); ensureSel();
  const sel=document.getElementById('ntYearSel'); if(!sel)return;
  const curY=yr(selMonth);
  if(!sel.innerHTML||sel.innerHTML.indexOf(curY)===-1){
    sel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  }
  sel.onchange=renderNetTable;
}

function renderNetTable(){
  const ntYSel=document.getElementById('ntYearSel');
  const y=ntYSel?ntYSel.value:(new Date().getFullYear().toString());
  const ms=monthsForYear(y);
  const tbody=document.getElementById('ntBody'); if(!tbody)return;
  tbody.innerHTML='';
  // Show all months in this year that have data, plus current month
  const dataMs=new Set(ms);
  const curMo=selMonth.startsWith(y)?selMonth:null;
  if(curMo) dataMs.add(curMo);
  const displayMs=[...dataMs].sort();
  displayMs.forEach(m=>{
    const exp=DB.transactions.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const inc=DB.income.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const net=inc-exp;
    const pct=inc>0?(exp/inc*100):null;
    const pctStr=pct!==null?pct.toFixed(2)+'%':'—';
    const pctCls=pct!==null?(pct>100?'neg':pct<85?'pos':''):'' ;
    const tr=document.createElement('tr');
    if(m===selMonth) tr.className='hi';
    tr.innerHTML=`<td>${mlbl(m)}</td><td class="pos">${N2(inc)}</td><td class="${exp>0?'neg':''}">${N2(exp)}</td><td class="${net>=0?'pos':'neg'}">${net<0?'−':''}${N2(Math.abs(net))}</td><td class="${pctCls}">${pctStr}</td>`;
    tbody.appendChild(tr);
  });
  const yExp=DB.transactions.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yInc=DB.income.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yNet=yInc-yExp;
  const yPct=yInc>0?(yExp/yInc*100):null;
  const fr=document.getElementById('ntFoot'); if(fr){
    fr.innerHTML=`<td><strong>${y} Total</strong></td><td class="pos"><strong>${N2(yInc)}</strong></td><td class="neg"><strong>${N2(yExp)}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td><td class="${yPct!==null&&yPct>100?'neg':'pos'}"><strong>${yPct!==null?yPct.toFixed(2)+'%':'—'}</strong></td>`;
  }
}


function renderCatBarsFromData(txns){
  const cats={};
  (txns||[]).forEach(t=>{const c2=EC(t.catId);const n=c2?c2.name:'Other';cats[n]=(cats[n]||0)+t.amount;});
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const max=sorted.length?sorted[0][1]:1;
  const total=sorted.reduce((s,[,v])=>s+v,0);
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data for this period</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>{
    const pct=total>0?(v/total*100).toFixed(1):'0.0';
    return`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}<span style="color:var(--t3);font-size:9.5px;margin-left:3px">${pct}%</span></div></div>`;
  }).join('');
}
function renderCatBars(){renderCatBarsFromData(getAcData().txns);};
  DB.transactions.filter(t=>mk(t.date)===m).forEach(t=>{
    const c=EC(t.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+t.amount;
  });
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncome(){
  ensureSel();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('iLbl').textContent=mlbl(selMonth);
  document.getElementById('hIncT').textContent=fS(tot);
  document.getElementById('hAct').textContent=N2(act);
  document.getElementById('hPas').textContent=N2(pas);
  document.getElementById('hIYTD').textContent=N2(ytdI());
  document.getElementById('hINYTD').textContent=N2(ytdI()-ytdE());
  const cats={};
  items.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No income data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--inc)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calSt[id]={y:date.getFullYear(),m:date.getMonth(),sel:date,cb};drawCal(id);}
function drawCal(id){
  const s=calSt[id]; if(!s)return;
  const el=document.getElementById(id); if(!el)return;
  const {y,m,sel}=s;
  const fd=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  const today=new Date();
  const ml=new Date(y,m).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-h"><button class="cal-nv" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nv" onclick="calNv('${id}',1)">›</button></div><div class="cal-g">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d emp"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===y&&sel.getMonth()===m&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' tod':''}${iS?' sel':''}" onclick="calPk('${id}',${y},${m},${d})">${d}</div>`;
  }
  h+='</div>'; el.innerHTML=h;
}
function calNv(id,d){const s=calSt[id];s.m+=d;if(s.m<0){s.m=11;s.y--;}if(s.m>11){s.m=0;s.y++;}drawCal(id);}
function calPk(id,y,m,d){const s=calSt[id];s.sel=new Date(y,m,d);s.cb(s.sel);drawCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSh')    prepExp();
  if(id==='incSh')    prepInc();
  if(id==='catSh')    renderCatSh();
  if(id==='incCatSh') renderIncCatSh();
  if(id==='budgetEditSh') openBudgetEdit();
  if(id==='divSh')    prepDivSh();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  if(!document.querySelectorAll('.sheet.on').length) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense sheet ── */
function prepExp(){
  const isE=editEId!==null;
  document.getElementById('expShT').textContent=isE?'Edit Expense':'Add Expense';
  document.getElementById('expSaveB').textContent=isE?'Update Expense':'Save Expense';
  document.getElementById('expBnr').style.display=isE?'':'none';
  document.getElementById('expDelB').style.display=isE?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KI[c.type]||''} ${c.name}</option>`;});
  sel.onchange=()=>{const c=EC(sel.value);if(c)setType(c.type);};
  if(isE){
    const tx=DB.transactions.find(t=>t.id===editEId); if(!tx)return;
    expDate=pDS(tx.date);
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId; setType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on')); expKT='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDT').textContent=fDD(d);});
}
function setType(t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKT=t;}
function pickT(el,t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKT=t;}

/* ── Income sheet ── */
function prepInc(){
  const isE=editIId!==null;
  document.getElementById('incShT').textContent=isE?'Edit Income':'Add Income';
  document.getElementById('incSaveB').textContent=isE?'Update Income':'Save Income';
  document.getElementById('incBnr').style.display=isE?'':'none';
  document.getElementById('incDelB').style.display=isE?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isE){
    const item=DB.income.find(i=>i.id===editIId); if(!item)return;
    incDate=pDS(item.date);
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value=''; document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDT').textContent=fDD(d);});
}

/* ── Edit tap ── */
function editExp(id){
  const el=document.getElementById('e-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editEId=id; openSheet('expSh');
}
function editInc(id){
  const el=document.getElementById('i-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIId=id; openSheet('incSh');
}

/* ── Save ── */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  const cat=EC(catId); const type=cat?cat.type:(expKT||'needs');
  if(editEId){
    const i=DB.transactions.findIndex(t=>t.id===editEId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    toast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate)); toast('✓ Expense saved','ok');
  }
  saveDB(); closeSheet('expSh'); renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  if(editIId){
    const i=DB.income.findIndex(x=>x.id===editIId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    toast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate)); toast('✓ Income saved','ok');
  }
  saveDB(); closeSheet('incSh'); renderAll();
}
function delExp(){showCf('Delete expense?','This entry will be removed permanently.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editEId);saveDB();closeSheet('expSh');renderAll();toast('Deleted','ok');});}
function delInc(){showCf('Delete income?','This entry will be removed permanently.',()=>{DB.income=DB.income.filter(i=>i.id!==editIId);saveDB();closeSheet('incSh');renderAll();toast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE TO DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,scx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;scx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault(); scx=e.touches[0].clientX;
  const sh=sx-scx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,80)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-scx; const el=document.getElementById(id);
  if(dx>65){
    if(el)el.style.transform='translateX(-80px)';
    const rid=id.replace(/^(e-|i-)/,'');
    showCf('Delete entry?','This cannot be undone.',
      ()=>{if(isInc)DB.income=DB.income.filter(i=>i.id!==rid);else DB.transactions=DB.transactions.filter(t=>t.id!==rid);saveDB();renderAll();toast('Deleted','ok');},
      ()=>{if(el)el.style.transform='';}
    );
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showCf(t,s,ok,cx){_cfOk=ok;_cfCx=cx||null;document.getElementById('cfT').textContent=t;document.getElementById('cfS').textContent=s;document.getElementById('cfDlg').classList.add('on');}
function closeCf(){document.getElementById('cfDlg').classList.remove('on');if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;}
document.getElementById('cfOk').onclick=()=>{document.getElementById('cfDlg').classList.remove('on');if(_cfOk){_cfOk();_cfOk=null;}};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
function renderCatSh(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${KC[c.type]||'#888'}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chEC('${c.id}',this.value)">
        ${['needs','wants','cult','unex'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}
      </select>
      <button class="cm-del" onclick="rmEC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="ncn" placeholder="New category…" type="text"/><select class="fse" id="nct" style="width:100px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="cult">📚 Culture</option><option value="unex">⚡ Unexpected</option></select><button class="add-b" onclick="addEC()">Add</button></div>`;
  body.innerHTML=h;
}
function chEC(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSh();}}
function rmEC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSh();renderAll();}
function addEC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){toast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSh();toast('✓ Added','ok');}

function renderIncCatSh(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--inc)':'var(--pass)';
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${clr}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t" style="color:${clr}">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chIC('${c.id}',this.value)">
        <option value="active"${c.type==='active'?' selected':''}>Active</option>
        <option value="passive"${c.type==='passive'?' selected':''}>Passive</option>
      </select>
      <button class="cm-del" onclick="rmIC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="nin" placeholder="New income category…" type="text"/><select class="fse" id="nit" style="width:95px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-b inc" onclick="addIC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIC(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSh();}}
function rmIC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSh();}
function addIC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){toast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSh();toast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   IMPORT (CSV / XLSX) — ROBUST PARSER
═══════════════════════════════════════════════════ */
function setIT(t){
  impType=t;
  document.getElementById('itE').className='itb'+(t==='expense'?' exp':'');
  document.getElementById('itI').className='itb'+(t==='income'?' inc':'');
  updImpCat();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZ').classList.remove('hov');const f=e.dataTransfer.files[0];if(f)procFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)procFile(f);e.target.value='';}
function procFile(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.csv')){const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);}
  else if(n.endsWith('.xlsx')||n.endsWith('.xls')){const r=new FileReader();r.onload=ev=>parseXLSX(ev.target.result);r.readAsArrayBuffer(f);}
  else toast('Upload CSV or Excel file','err');
}
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n'); let hi=0;
  while(hi<lines.length&&!lines[hi].trim())hi++;
  if(hi>=lines.length){toast('Empty file','err');return;}
  stmtHdrs=csvSplit(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=csvSplit(lines[i]);
    if(vals.every(v=>!v.trim()))continue;
    const row={};stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){toast('No data rows','err');return;}
  showMapper();
}
function csvSplit(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}
    else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);return res.map(s=>s.replace(/^"|"$/g,''));
}
async function parseXLSX(buf){
  toast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const sk=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const rows=parseSheetXML(zip[sk]||'',ss);
    if(!rows.length){toast('No sheet data','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){toast('No data rows','err');return;}
    showMapper();
  }catch(e){toast('Excel error — try CSV export','err');}
}
async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf),files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true),csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true),exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl,cd=bytes.slice(ds,ds+csz);
    if(comp===0)files[fn]=new TextDecoder().decode(cd);
    else if(comp===8&&typeof DecompressionStream!=='undefined'){
      try{const d=new DecompressionStream('deflate-raw');const w=d.writable.getWriter(),r=d.readable.getReader();w.write(cd);w.close();
        const ch=[];let done=false;while(!done){const{value,done:dd}=await r.read();if(dd)done=true;else ch.push(value);}
        const tot=ch.reduce((s,c)=>s+c.length,0),out=new Uint8Array(tot);let pos=0;
        ch.forEach(c=>{out.set(c,pos);pos+=c.length;});files[fn]=new TextDecoder().decode(out);}catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}
function parseSSXML(xml){if(!xml)return[];const res=[];const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(xml))!==null){const t=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));res.push(t.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));}return res;}
function parseSheetXML(xml,ss){if(!xml)return[];const rows=[];const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;while((rm=rRe.exec(xml))!==null){const cells=[];const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;while((cm=cRe.exec(rm[1]))!==null){const t=(cm[1].match(/\bt="([^"]+)/)||[])[1]||'';const v=(cm[2].match(/<v>([^<]*)<\/v>/)||[])[1]||'';const fi=(cm[2].match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';cells.push(fi||(t==='s'?ss[parseInt(v)]||'':v));}if(cells.length)rows.push(cells);}return rows;}

function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  updImpCat(); renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCat(){
  const sel=document.getElementById('impDef'); if(!sel)return;
  sel.innerHTML=(impType==='income'?DB.incCats:DB.expCats).map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}
function colV(row,sid){const idx=parseInt(document.getElementById(sid).value);return isNaN(idx)?'':String(Object.values(row)[idx]||'').trim();}

function parseAmt(s){
  if(!s)return 0; let str=String(s).trim();
  if(!str||str==='—'||str==='-')return 0;
  const neg=str.startsWith('(')||str.startsWith('-');
  str=str.replace(/[^0-9.,]/g,'');if(!str)return 0;
  const lc=str.lastIndexOf(','),ld=str.lastIndexOf('.');
  if(lc>ld)str=str.replace(/\./g,'').replace(',','.');else str=str.replace(/,/g,'');
  const n=parseFloat(str);return isNaN(n)?0:(neg?-Math.abs(n):n);
}
function parseDt(s){
  if(!s)return null; let str=String(s).trim().replace(/^"|"$/g,'');if(!str)return null;
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{const[,a,b,y]=m;const yr2=y.length===2?'20'+y:y;return`${yr2}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;}}
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{const yr2=m[3].length===2?'20'+m[3]:m[3];return`${yr2}-${mo[m[2].toLowerCase().slice(0,3)]||'01'}-${m[1].padStart(2,'0')}`;}}
  const serial=parseFloat(str);if(!isNaN(serial)&&serial>1000&&serial<100000){const d=new Date((serial-25569)*86400*1000);if(!isNaN(d.getTime()))return dstr(d);}
  const nd=new Date(str);if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}
function renderPreview(){
  document.getElementById('prevB').className='prev-b on';
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(r=>{const a=parseAmt(colV(r,'mAmt')),d=parseDt(colV(r,'mDate'));if(d&&a!==0){valid++;total+=Math.abs(a);}else skipped++;});
  document.getElementById('prevCt').textContent=`(${valid}/${parsedRows.length})`;
  document.getElementById('stR').textContent=valid;
  document.getElementById('stT').textContent=N2(total);
  document.getElementById('stS').textContent=skipped;
  document.getElementById('prevRows').innerHTML=parsedRows.slice(0,5).map(r=>{
    const d=parseDt(colV(r,'mDate'))||'?',de=colV(r,'mDesc')||'—',a=parseAmt(colV(r,'mAmt'));
    return`<div class="prev-r"><div class="prev-dt">${d}</div><div class="prev-de">${esc(de)}</div><div class="prev-am ${impType==='income'?'ia':'ea'}">${impType==='income'?'+':'−'}${N2(Math.abs(a))}</div></div>`;
  }).join('');
}

const EXP_KW=[[/grab|gojek|taxi|mrt|bus|ez.link|transport/i,'Transport'],[/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart/i,'Groceries'],[/restaurant|cafe|kopi|hawker|food|mcdonald|kfc|subway|dining/i,'Dining Out'],[/netflix|spotify|cinema|shaw|cathay|movie|entertainment/i,'Entertainment'],[/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|dental/i,'Medical'],[/insurance|prudential|aia|great.eastern/i,'Insurance'],[/book|course|education|udemy|skillsfuture/i,'Books & Edu'],[/gym|fitness|yoga|wellness|spa/i,'Gym / Wellness'],[/iras|tax/i,'Tax'],[/repair|renovation/i,'Repairs']];
const INC_KW=[[/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],[/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],[/bonus/i,'Bonus']];

function doImport(){
  const defCat=document.getElementById('impDef').value;
  let added=0,skipped=0;
  parsedRows.forEach(r=>{
    const dt=parseDt(colV(r,'mDate')),amt=parseAmt(colV(r,'mAmt')),desc=colV(r,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCat;
    if(impType==='expense'){
      for(const[re,nm] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:EC(catId)?.type||'needs',note:desc});
    }else{
      for(const[re,nm] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:IC(catId)?.type||'active',note:desc});
    }
    added++;
  });
  saveDB(); closeSheet('importSh'); renderAll();
  toast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   DIVIDENDS
═══════════════════════════════════════════════════ */
function prepDivSh(){
  const sel=document.getElementById('divCat'); sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivF(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{document.getElementById('divPaste').value=ev.target.result;};r.readAsText(f);e.target.value='';}
function importDivs(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCat').value;
  if(!raw){toast('Paste or upload data','err');return;}
  let added=0,skipped=0;
  raw.split(/\r?\n/).forEach(line=>{
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/))return;
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{if(!dt){const pd=parseDt(p);if(pd)dt=pd;}if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);if(!desc&&isNaN(parseFloat(p))&&!parseDt(p))desc=p;});
    if(!dt||!amt){skipped++;return;}
    if(DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId)){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSh');renderAll();
  toast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   BACKUP
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(u);
  toast('✓ Exported','ok');
}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);
      if(d.transactions!==undefined){
        DB=d;if(!DB.budgets)DB.budgets={...DEF_BGT};if(!DB.budgetsByMonth)DB.budgetsByMonth={};
        saveDB();renderAll();toast('✓ Backup restored','ok');
      }else toast('Invalid backup file','err');
    }catch{toast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let _tt;
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal')&&!e.target.closest('.dbtn'))
    document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
:root{
  --bg:#f5efe6;--bg2:#ede5d8;--bg3:#e3d9c8;--bg4:#d4c8b4;
  --card:#faf6f0;--card2:#f0e8da;
  --b1:rgba(139,118,90,.18);--b2:rgba(139,118,90,.32);--b3:rgba(139,118,90,.5);
  --t1:#2d2417;--t2:#6b5a44;--t3:#9c8a73;--tinv:#faf6f0;
  --needs:#3d6b5f;--needs-bg:rgba(61,107,95,.1);
  --wants:#a0521a;--wants-bg:rgba(160,82,26,.1);
  --cult:#5f4a8f;--cult-bg:rgba(95,74,143,.1);
  --unex:#8a6a18;--unex-bg:rgba(138,106,24,.1);
  --inc:#256b47;--inc-bg:rgba(37,107,71,.1);
  --pass:#185880;--pass-bg:rgba(24,88,128,.1);
  --pos:#256b47;--neg:#9b2f25;
  --acc:#a0521a;--gold:#8a6a18;
  --over:#9b2f25;--over-bg:rgba(155,47,37,.08);
  --under:#256b47;--under-bg:rgba(37,107,71,.08);
  --r:14px;--rs:9px;
  --tab:58px;--hdr:62px;
  --st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);
  --fs:'Lora',Georgia,serif;--fn:'IBM Plex Sans','Helvetica Neue',sans-serif;--fm:'IBM Plex Mono','Courier New',monospace;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:var(--fn);background:var(--bg);color:var(--t1);overflow:hidden;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;user-select:none;font-size:14px;line-height:1.5}
input,select,textarea{font-family:var(--fn)}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ── Shell ── */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}
.hdr{flex-shrink:0;height:calc(var(–hdr) + var(–st));padding-top:var(–st);background:var(–bg);border-bottom:1.5px solid var(–b2);display:flex;align-items:flex-end;padding-bottom:12px;padding-inline:18px;gap:8px;z-index:50}
.hdr-title{font-family:var(–fs);font-size:20px;font-weight:700;flex:1;color:var(–t1)}
.hdr-title em{color:var(–acc);font-style:italic}
.hdr-pill{font-family:var(–fm);font-size:10.5px;color:var(–t2);background:var(–bg3);border:1px solid var(–b2);border-radius:18px;padding:4px 10px;cursor:pointer;white-space:nowrap}
.content{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}
.tabbar{flex-shrink:0;height:calc(var(–tab) + var(–sb));padding-bottom:var(–sb);background:var(–card);border-top:1.5px solid var(–b2);display:flex;align-items:stretch;z-index:50}
.ti{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding-top:6px;-webkit-tap-highlight-color:transparent}
.ti:active{opacity:.7}
.ti-ico{font-size:18px}
.ti-lbl{font-size:9.5px;font-weight:600;color:var(–t3);letter-spacing:.5px;text-transform:uppercase}
.ti.on .ti-lbl{color:var(–acc)}
.ti.on .ti-ico{transform:scale(1.1)}
.page{display:none;animation:pgIn .2s ease;padding-bottom:28px}
.page.on{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}

/* ── Sections ── */
.s{padding:13px 15px 0}
.s-ttl{font-family:var(–fs);font-size:11.5px;font-weight:600;color:var(–t3);letter-spacing:1.8px;text-transform:uppercase;margin-bottom:9px;padding-left:2px}
.card{background:var(–card);border:1px solid var(–b1);border-radius:var(–r);overflow:hidden}

/* ── Dropdown row ── */
.dr{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.dr-lbl{font-size:11.5px;color:var(–t2);font-weight:500;flex-shrink:0}
.sel{appearance:none;-webkit-appearance:none;background:var(–card);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:12px;font-weight:500;padding:5px 26px 5px 9px;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 8px center;cursor:pointer;outline:none;flex-shrink:0}
.sel:focus{border-color:var(–acc)}
.seg{display:flex;background:var(–bg3);border:1px solid var(–b1);border-radius:7px;padding:2px;gap:2px;flex-shrink:0}
.segb{padding:5px 11px;border-radius:5px;border:none;background:none;color:var(–t2);font-size:11.5px;font-weight:500;cursor:pointer;font-family:var(–fn);transition:all .15s;white-space:nowrap}
.segb.on{background:var(–card);color:var(–t1);box-shadow:0 1px 3px rgba(0,0,0,.12)}

/* ── Hero ── */
.hero{margin:13px 15px 10px;background:var(–t1);border-radius:16px;padding:20px 18px 16px;position:relative;overflow:hidden}
.hero::after{content:’’;position:absolute;top:-35px;right:-25px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.04);pointer-events:none}
.h-eye{font-family:var(–fm);font-size:9.5px;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:5px}
.h-net{font-family:var(–fs);font-size:36px;font-weight:700;letter-spacing:-1.5px;line-height:1;color:#fff}
.h-net.pos{color:#7ee8a8}
.h-net.neg{color:#f09090}
.h-row{display:flex;gap:0;margin-top:13px;padding-top:10px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap}
.h-item{flex:1;min-width:0;padding-right:12px}
.h-item-l{font-size:9px;color:rgba(255,255,255,.4);letter-spacing:.7px;text-transform:uppercase;margin-bottom:2px;font-family:var(–fn);white-space:nowrap}
.h-item-v{font-family:var(–fm);font-size:12.5px;font-weight:500;color:#fff;white-space:nowrap}
.h-item-v.g{color:#7ee8a8}
.h-item-v.r{color:#f09090}
.h-item-v.b{color:#90c8f0}

/* ── Month scroller ── */
.mscroll{display:flex;gap:6px;padding:4px 15px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.mscroll::-webkit-scrollbar{display:none}
.mchip{flex-shrink:0;padding:5px 12px;border-radius:16px;font-size:11.5px;font-weight:500;white-space:nowrap;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);cursor:pointer;transition:all .15s}
.mchip.on{background:var(–acc);border-color:var(–acc);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── KK summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 15px;margin-top:2px}
.kk-card{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:11px 12px;position:relative}
.kk-card::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:3px 0 0 3px}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.cult::before{background:var(–cult)}
.kk-card.unex::before{background:var(–unex)}
.kk-l{font-size:9.5px;color:var(–t3);letter-spacing:.6px;text-transform:uppercase;margin-bottom:4px}
.kk-v{font-family:var(–fm);font-size:16px;font-weight:500;color:var(–t1)}
.kk-s{font-size:10px;color:var(–t3);margin-top:2px}

/* ── Transaction list ── */
.tx-grp-hdr{font-size:10.5px;color:var(–t3);padding:10px 3px 4px;font-family:var(–fm);letter-spacing:.5px}
.tx-wrap{position:relative;border-radius:var(–rs);margin-bottom:5px;overflow:hidden}
.tx-del-bg{position:absolute;right:0;top:0;bottom:0;width:75px;background:rgba(155,47,37,.13);display:flex;align-items:center;justify-content:center;color:var(–neg);font-size:17px}
.tx-row{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);cursor:pointer;position:relative;overflow:hidden;transition:border-color .15s;will-change:transform}
.tx-row::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-row.needs::before{background:var(–needs)}
.tx-row.wants::before{background:var(–wants)}
.tx-row.cult::before{background:var(–cult)}
.tx-row.unex::before{background:var(–unex)}
.tx-row.income::before{background:var(–inc)}
.tx-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.tx-row.needs .tx-ico{background:var(–needs-bg)}
.tx-row.wants .tx-ico{background:var(–wants-bg)}
.tx-row.cult .tx-ico{background:var(–cult-bg)}
.tx-row.unex .tx-ico{background:var(–unex-bg)}
.tx-row.income .tx-ico{background:var(–inc-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–t1)}
.tx-sub{font-size:10.5px;color:var(–t3);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tx-right{text-align:right;flex-shrink:0}
.tx-amt{font-family:var(–fm);font-size:13.5px;font-weight:500;color:var(–t1);white-space:nowrap}
.tx-row.income .tx-amt{color:var(–inc)}
.tx-date-sub{font-size:9.5px;color:var(–t3);margin-top:1px;font-family:var(–fm)}

/* ── FAB ── */
.fab{position:fixed;bottom:calc(var(–tab) + var(–sb) + 13px);right:calc(50% - 215px + 13px);width:52px;height:52px;border-radius:15px;background:var(–acc);border:none;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 5px 18px rgba(160,82,26,.38);display:flex;align-items:center;justify-content:center;transition:all .18s;z-index:100}
.fab:active{transform:scale(.9)}

/* ── Budget vs Actual ── */
.bvsa{width:100%;border-collapse:collapse;table-layout:fixed}
.bvsa th{padding:7px 7px;color:var(–t3);font-weight:600;font-size:9.5px;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);text-align:right;background:var(–bg2);white-space:nowrap}
.bvsa th:first-child{text-align:left;width:30%}
.bvsa th:nth-child(2){width:17%}
.bvsa th:nth-child(3){width:17%}
.bvsa th:nth-child(4){width:36%}
.bvsa td{padding:8px 7px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;vertical-align:middle}
.bvsa td:first-child{text-align:left;font-family:var(–fn);font-size:12px;font-weight:500}
.bvsa tr:last-child td{border-bottom:none}
.bvsa .tot td{background:var(–bg2);border-top:1.5px solid var(–b2);font-weight:700;border-bottom:none}
.kk-name{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:500}
.kk-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.dv{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dv-a{font-size:11px;font-weight:600;font-family:var(–fm);white-space:nowrap}
.dv-p{font-size:9.5px;font-family:var(–fm);white-space:nowrap}
.dv.ov .dv-a,.dv.ov .dv-p{color:var(–over)}
.dv.un .dv-a,.dv.un .dv-p{color:var(–under)}
.dv.ze .dv-a,.dv.ze .dv-p{color:var(–t3)}

/* ── Budget edit ── */
.be-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–b1)}
.be-row:last-of-type{border-bottom:none}
.be-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.be-lbl{flex:1;font-size:13px;font-weight:500}
.be-inp{width:95px;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13.5px;padding:7px 9px;outline:none;text-align:right;user-select:text;-webkit-user-select:text}
.be-inp:focus{border-color:var(–acc)}

/* ── Bar+Line chart ── */
.chart-lg{display:flex;gap:10px;padding:6px 2px 0;flex-wrap:wrap}
.clg-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–t2)}
.clg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.clg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}

/* ── Analytics ── */
.ac-ctrl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:10px}
.ac-stat-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px}
.ac-stat{background:var(–card);border:1px solid var(–b1);border-radius:var(–rs);padding:9px 8px;text-align:center}
.ac-sl{font-size:9px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px}
.ac-sv{font-family:var(–fm);font-size:12.5px;font-weight:600;color:var(–t1)}
.ac-sv.pos{color:var(–pos)}
.ac-sv.neg{color:var(–neg)}

/* ── Pie chart ── */
.pie-sec{display:flex;align-items:flex-start;gap:12px}
.pie-wr{position:relative;flex-shrink:0;width:110px;height:110px}
.pie-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;pointer-events:none}
.pie-ca{font-family:var(–fm);font-size:10.5px;font-weight:600;color:var(–t1);line-height:1.2}
.pie-cl{font-size:8.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.pie-lgnd{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0;padding-top:4px}
.pie-lr{display:flex;align-items:center;gap:5px;min-width:0}
.pie-ld{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.pie-ln{flex:1;font-size:11px;color:var(–t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pie-lp{font-family:var(–fm);font-size:10px;color:var(–t3);flex-shrink:0;margin-left:3px}
.pie-la{font-family:var(–fm);font-size:9.5px;color:var(–t3);flex-shrink:0}

/* ── Net table ── */
.nt{width:100%;border-collapse:collapse;font-size:11.5px}
.nt th{padding:7px 8px;color:var(–t3);font-size:9px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;border-bottom:1.5px solid var(–b2);background:var(–bg2);text-align:right;white-space:nowrap}
.nt th:first-child{text-align:left}
.nt td{padding:8px;border-bottom:1px solid var(–b1);font-family:var(–fm);font-size:11px;text-align:right;white-space:nowrap}
.nt td:first-child{text-align:left;font-family:var(–fn);font-size:11.5px;font-weight:500}
.nt tr:last-child td{border-bottom:none}
.nt .hi td{background:rgba(160,82,26,.05);font-weight:700}
.pos{color:var(–pos)}.neg{color:var(–neg)}

/* ── Bar chart ── */
.br-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.br-l{font-size:11px;width:90px;flex-shrink:0;color:var(–t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.br-tr{flex:1;height:7px;background:var(–bg3);border-radius:3px;overflow:hidden}
.br-f{height:100%;border-radius:3px;transition:width .45s cubic-bezier(.34,1.56,.64,1)}
.br-v{font-family:var(–fm);font-size:10.5px;color:var(–t2);width:58px;text-align:right;flex-shrink:0}

/* ── Overlay / Sheet ── */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .25s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%) translateY(100%);width:100%;max-width:430px;background:var(–card);border-radius:20px 20px 0 0;border:1px solid var(–b2);border-bottom:none;z-index:201;transition:transform .3s cubic-bezier(.32,.72,0,1);max-height:92vh;display:flex;flex-direction:column;padding-bottom:var(–sb)}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sh-hdl{width:32px;height:4px;background:var(–bg4);border-radius:2px;margin:10px auto 0;flex-shrink:0}
.sh-hdr{padding:14px 17px 11px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;border-bottom:1px solid var(–b1)}
.sh-ttl{font-family:var(–fs);font-size:16px;font-weight:700;color:var(–t1)}
.sh-x{width:26px;height:26px;border-radius:50%;background:var(–bg3);border:1px solid var(–b1);color:var(–t2);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.sh-body{flex:1;overflow-y:auto;padding:14px 17px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:14px}
.flbl{font-size:10px;color:var(–t3);letter-spacing:.9px;text-transform:uppercase;margin-bottom:6px;display:block;font-family:var(–fm)}
.fi,.fse{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:14px;padding:10px 12px;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .18s;user-select:text;-webkit-user-select:text}
.fi:focus,.fse:focus{border-color:var(–acc)}
.fi::placeholder{color:var(–t3)}
.fse{cursor:pointer;background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘10’ height=‘6’%3E%3Cpath d=‘M1 1l4 4 4-4’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.fa-wr{display:flex;align-items:center;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);overflow:hidden;transition:border-color .18s}
.fa-wr:focus-within{border-color:var(–acc)}
.fa-cur{padding:10px 7px 10px 12px;font-family:var(–fm);font-size:13px;color:var(–t3);flex-shrink:0}
.fa-inp{flex:1;background:none;border:none;color:var(–t1);font-family:var(–fm);font-size:18px;font-weight:500;padding:9px 12px 9px 0;outline:none;user-select:text;-webkit-user-select:text}
.fa-inp::placeholder{color:var(–t3);font-size:18px}

/* ── Type pills ── */
.pills{display:flex;gap:6px;flex-wrap:wrap}
.pill{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;border:1.5px solid;cursor:pointer;transition:all .15s}
.pill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.pill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.pill[data-t=“cult”]{border-color:var(–cult);color:var(–cult)}
.pill[data-t=“unex”]{border-color:var(–unex);color:var(–unex)}
.pill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.pill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.pill.on[data-t=“cult”]{background:var(–cult);color:#fff}
.pill.on[data-t=“unex”]{background:var(–unex);color:#fff}

/* ── Calendar ── */
.dbtn{width:100%;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fm);font-size:13px;padding:10px 12px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;transition:border-color .18s}
.dbtn:active{border-color:var(–acc)}
.cal{background:var(–bg2);border:1px solid var(–b2);border-radius:var(–r);padding:12px 10px;margin-top:6px;display:none;width:100%}
.cal.on{display:block}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.cal-nv{width:30px;height:30px;border-radius:7px;background:var(–bg3);border:1px solid var(–b1);color:var(–t1);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cal-nv:active{transform:scale(.88)}
.cal-my{font-family:var(–fs);font-size:14px;font-weight:700;color:var(–t1)}
.cal-g{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:31px;gap:2px}
.cal-dn{display:flex;align-items:center;justify-content:center;font-size:9.5px;color:var(–t3);letter-spacing:.3px;font-family:var(–fm);height:22px}
.cal-d{display:flex;align-items:center;justify-content:center;font-size:12.5px;border-radius:7px;cursor:pointer;transition:all .12s;color:var(–t1)}
.cal-d:not(.emp):hover{background:var(–bg4)}
.cal-d.tod{color:var(–acc);font-weight:700}
.cal-d.sel{background:var(–acc);color:#fff;font-weight:700}
.cal-d.emp{pointer-events:none}
.cal-d:active:not(.emp){transform:scale(.86)}

/* ── Buttons ── */
.btn{width:100%;padding:13px;border-radius:var(–rs);background:var(–acc);border:none;color:#fff;font-family:var(–fn);font-size:14.5px;font-weight:600;cursor:pointer;transition:all .18s;margin-top:4px}
.btn:active{transform:scale(.97);opacity:.9}
.btn.inc{background:var(–inc);color:#fff}
.btn.dng{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25);margin-top:8px}
.edit-banner{background:rgba(160,82,26,.08);border:1px solid rgba(160,82,26,.2);border-radius:var(–rs);padding:7px 10px;margin-bottom:11px;font-size:11.5px;color:var(–acc);display:flex;align-items:center;gap:6px}

/* ── Category manage ── */
.cm-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(–b1)}
.cm-r:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-n{font-size:13px;font-weight:500}
.cm-t{font-size:10.5px;color:var(–t3);margin-top:1px}
.cm-del{width:26px;height:26px;border-radius:7px;background:rgba(155,47,37,.1);border:none;color:var(–neg);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.add-r{display:flex;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(–b1)}
.add-i{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:var(–rs);color:var(–t1);font-family:var(–fn);font-size:13px;padding:8px 10px;outline:none;user-select:text;-webkit-user-select:text}
.add-i:focus{border-color:var(–acc)}
.add-b{padding:8px 12px;background:var(–acc);border:none;border-radius:var(–rs);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.add-b.inc{background:var(–inc)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(–b1);transition:background .12s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.si-t{flex:1}
.si-title{font-size:13.5px;font-weight:500}
.si-sub{font-size:11px;color:var(–t3);margin-top:1px}
.si-arr{color:var(–t3);font-size:13px}

/* ── Import ── */
.it-tog{display:flex;gap:6px;margin-bottom:12px}
.itb{flex:1;padding:8px;border-radius:var(–rs);border:1.5px solid var(–b2);background:none;color:var(–t2);font-size:12px;font-weight:500;cursor:pointer;transition:all .15s;font-family:var(–fn)}
.itb.exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itb.inc{border-color:var(–inc);color:var(–inc);background:var(–inc-bg)}
.uz{border:2px dashed var(–b2);border-radius:var(–r);padding:22px 14px;text-align:center;cursor:pointer;transition:all .15s;margin-bottom:12px}
.uz:active,.uz.hov{border-color:var(–acc);background:rgba(160,82,26,.04)}
.uz-ico{font-size:26px;margin-bottom:7px}
.uz-t{font-size:13px;color:var(–t2);line-height:1.4}
.uz-s{font-size:11px;color:var(–t3);margin-top:4px}
.cm-row{display:flex;align-items:center;gap:7px;margin-bottom:6px}
.cml{font-size:11.5px;color:var(–t2);width:80px;flex-shrink:0}
.csel{flex:1;background:var(–bg2);border:1px solid var(–b2);border-radius:7px;color:var(–t1);font-size:12px;padding:6px 8px;outline:none;appearance:none;-webkit-appearance:none;user-select:text;-webkit-user-select:text}
.csel:focus{border-color:var(–acc)}
.prev-b{background:var(–bg2);border:1px solid var(–b1);border-radius:var(–rs);padding:10px 12px;margin-bottom:10px;display:none}
.prev-b.on{display:block}
.prev-r{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid var(–b1);font-size:11px}
.prev-r:last-child{border-bottom:none}
.prev-dt{font-family:var(–fm);color:var(–t3);flex-shrink:0;width:72px;font-size:10.5px}
.prev-de{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.prev-am{font-family:var(–fm);font-weight:500;flex-shrink:0}
.prev-am.ea{color:var(–wants)}
.prev-am.ia{color:var(–inc)}
.p-stats{display:flex;gap:12px;margin-top:8px;padding-top:8px;border-top:1px solid var(–b1)}
.pst{flex:1;text-align:center}
.pst-v{font-family:var(–fm);font-size:14px;font-weight:600}
.pst-l{font-size:9.5px;color:var(–t3);text-transform:uppercase;letter-spacing:.4px;margin-top:2px}

/* ── Toast ── */
.toast{position:fixed;top:calc(var(–hdr) + var(–st) + 8px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(–t1);border-radius:16px;padding:8px 17px;font-size:12px;font-weight:500;z-index:500;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap;max-width:88vw;color:var(–tinv)}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–pos)}
.toast.err{background:var(–neg)}
.toast.inf{background:var(–gold)}

/* ── Confirm ── */
.cf{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .2s}
.cf.on{pointer-events:all;opacity:1}
.cf-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.cf-box{position:relative;background:var(–card);border:1px solid var(–b2);border-radius:18px 18px 0 0;width:100%;max-width:430px;padding:20px 17px calc(17px + var(–sb));transform:translateY(100%);transition:transform .25s cubic-bezier(.32,.72,0,1)}
.cf.on .cf-box{transform:translateY(0)}
.cf-t{font-family:var(–fs);font-size:15px;font-weight:700;margin-bottom:5px}
.cf-s{font-size:12.5px;color:var(–t2);line-height:1.5;margin-bottom:16px}
.cf-acts{display:flex;gap:8px}
.cfb{flex:1;padding:12px;border-radius:var(–rs);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:var(–fn)}
.cfb-c{background:var(–bg3);color:var(–t2)}
.cfb-d{background:rgba(155,47,37,.1);color:var(–neg);border:1px solid rgba(155,47,37,.25)}

/* ── Empty ── */
.empty{text-align:center;padding:40px 16px;color:var(–t3)}
.empty-ico{font-size:34px;margin-bottom:10px}
.empty-txt{font-size:13px;line-height:1.6}
</style>

</head>
<body>
<div id="app">

<!-- HEADER -->

<div class="hdr">
  <div class="header-title hdr-title">家計簿 <em>Kakeibo</em></div>
  <div class="hdr-pill" id="hdrPill" onclick="goToday()">Today</div>
</div>

<!-- CONTENT -->

<div class="content" id="contentArea">

  <!-- ═══ JOURNAL PAGE ═══ -->

  <div class="page on" id="pg-journal">
    <div class="hero" id="heroCard">
      <div class="h-eye">Net Position · <span id="hLbl">—</span></div>
      <div class="h-net" id="hNet">S$ 0.00</div>
      <div class="h-row">
        <div class="h-item"><div class="h-item-l">Income</div><div class="h-item-v g" id="hInc">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Expenses</div><div class="h-item-v r" id="hExp">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Exp</div><div class="h-item-v r" id="hYTDE">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="mScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Kakeibo Breakdown</div>
      <div class="kk-grid">
        <div class="kk-card needs"><div class="kk-l">🏠 Needs</div><div class="kk-v" id="kkN">0.00</div><div class="kk-s" id="kkNc">0 items</div></div>
        <div class="kk-card wants"><div class="kk-l">✨ Wants</div><div class="kk-v" id="kkW">0.00</div><div class="kk-s" id="kkWc">0 items</div></div>
        <div class="kk-card cult"><div class="kk-l">📚 Culture</div><div class="kk-v" id="kkC">0.00</div><div class="kk-s" id="kkCc">0 items</div></div>
        <div class="kk-card unex"><div class="kk-l">⚡ Unexpected</div><div class="kk-v" id="kkU">0.00</div><div class="kk-s" id="kkUc">0 items</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:14px;padding-bottom:72px">
      <div class="s-ttl">Expense Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="txList"></div>
    </div>
  </div>

  <!-- ═══ BUDGET PAGE ═══ -->

  <div class="page" id="pg-budget">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Budget vs Actual</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="bYearSel"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="bMonthSel"></select>
        <div class="mchip" onclick="openSheet('budgetEditSh')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants);font-size:11px;padding:5px 10px">✏️ Set Budget</div>
      </div>
      <div class="card">
        <table class="bvsa">
          <thead><tr><th>Category</th><th>Budget</th><th>Actual</th><th>Deviation</th></tr></thead>
          <tbody id="bvsaBody"></tbody>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:15px;padding-bottom:72px">
      <div class="s-ttl">Monthly Budget vs Actual</div>
      <div class="card" style="padding:13px 11px 10px">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="chart-lg" id="bvaLg"></div>
      </div>
    </div>
  </div>

  <!-- ═══ ANALYTICS PAGE ═══ -->

  <div class="page" id="pg-analytics">
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Period</div>
      <div class="ac-ctrl">
        <div class="seg">
          <button class="segb on" id="acM" onclick="setAcMode('month')">Monthly</button>
          <button class="segb" id="acA" onclick="setAcMode('accum')">Accumulated</button>
        </div>
        <select class="sel" id="acY1"></select>
        <select class="sel" id="acM1"></select>
        <span id="acToLbl" style="font-size:11px;color:var(--t3);display:none">to</span>
        <select class="sel" id="acY2" style="display:none"></select>
        <select class="sel" id="acM2" style="display:none"></select>
      </div>
      <div class="ac-stat-g">
        <div class="ac-stat"><div class="ac-sl">Income</div><div class="ac-sv pos" id="acInc">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Expenses</div><div class="ac-sv neg" id="acExp">0.00</div></div>
        <div class="ac-stat"><div class="ac-sl">Net</div><div class="ac-sv" id="acNet">0.00</div></div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Expense Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="ePieSvg"></svg><div class="pie-ctr" id="ePieCtr"></div></div>
          <div class="pie-lgnd" id="ePieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Income Distribution</div>
      <div class="card" style="padding:13px">
        <div class="pie-sec">
          <div class="pie-wr"><svg viewBox="0 0 110 110" width="110" height="110" id="iPieSvg"></svg><div class="pie-ctr" id="iPieCtr"></div></div>
          <div class="pie-lgnd" id="iPieLgnd"></div>
        </div>
      </div>
    </div>
    <div class="s" style="padding-top:13px">
      <div class="s-ttl">Monthly Net Position</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="ntYearSel" onchange="renderNetTable()"></select>
      </div>
      <div class="card" style="overflow:auto">
        <table class="nt" id="ntTbl">
          <thead><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th><th>Cum. Net</th></tr></thead>
          <tbody id="ntBody"></tbody>
          <tfoot><tr id="ntFoot"><td colspan="5" style="padding:7px 8px;font-size:10.5px;color:var(--t3);text-align:center;font-style:italic;font-family:var(--fn)">Full year summary</td></tr></tfoot>
        </table>
      </div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Spending by Category</div>
      <div class="dr">
        <div class="dr-lbl">Year</div>
        <select class="sel" id="cbYearSel" onchange="renderCatBars()"></select>
        <div class="dr-lbl">Month</div>
        <select class="sel" id="cbMonthSel" onchange="renderCatBars()"></select>
      </div>
      <div class="card" style="padding:12px 11px"><div id="catBars"></div></div>
    </div>
  </div>

  <!-- ═══ INCOME PAGE ═══ -->

  <div class="page" id="pg-income">
    <div class="hero" style="background:linear-gradient(135deg,#162a20 0%,#1a3228 100%);border-color:rgba(37,107,71,.25)">
      <div class="h-eye" style="color:rgba(126,232,168,.4)">Total Income · <span id="iLbl">—</span></div>
      <div class="h-net pos" id="hIncT">S$ 0.00</div>
      <div class="h-row" style="border-color:rgba(126,232,168,.1)">
        <div class="h-item"><div class="h-item-l">Active</div><div class="h-item-v g" id="hAct">0.00</div></div>
        <div class="h-item"><div class="h-item-l">Passive</div><div class="h-item-v b" id="hPas">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Inc</div><div class="h-item-v g" id="hIYTD">0.00</div></div>
        <div class="h-item"><div class="h-item-l">YTD Net</div><div class="h-item-v b" id="hINYTD">0.00</div></div>
      </div>
    </div>
    <div class="mscroll" id="iMScroll"></div>
    <div class="s" style="padding-top:10px">
      <div class="s-ttl">Income by Category</div>
      <div class="card" style="padding:12px 11px"><div id="incBars"></div></div>
    </div>
    <div class="s" style="padding-top:13px;padding-bottom:72px">
      <div class="s-ttl">Income Transactions <span style="font-size:9px;color:var(--t3);font-family:var(--fm);margin-left:4px">Tap=edit · Swipe=delete</span></div>
      <div id="incTxList"></div>
    </div>
  </div>

  <!-- ═══ SETTINGS PAGE ═══ -->

  <div class="page" id="pg-settings">
    <div class="s"><div class="s-ttl" style="padding-top:8px">Manage</div></div>
    <div class="card" style="margin:0 15px">
      <div class="si" onclick="openSheet('catSh')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-t"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('incCatSh')"><div class="si-ico" style="background:var(--inc-bg)">💼</div><div class="si-t"><div class="si-title">Income Categories</div><div class="si-sub">Active / passive types</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('budgetEditSh')"><div class="si-ico" style="background:var(--unex-bg)">🎯</div><div class="si-t"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set per-month Kakeibo budgets</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('importSh')"><div class="si-ico" style="background:var(--cult-bg)">📂</div><div class="si-t"><div class="si-title">Import Statement</div><div class="si-sub">CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="openSheet('divSh')"><div class="si-ico" style="background:var(--pass-bg)">📈</div><div class="si-t"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-t"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON</div></div><div class="si-arr">›</div></div>
      <div class="si" onclick="document.getElementById('backupIn').click()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-t"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
    </div>
    <div class="s" style="margin-top:16px">
      <div class="s-ttl">Kakeibo Philosophy</div>
      <div class="card" style="margin:0;padding:12px 13px">
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;line-height:1.5">
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport, insurance</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment, travel</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--cult);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, wellness, personal growth</div></div>
          <div style="display:flex;gap:8px"><div style="width:8px;height:8px;border-radius:50%;background:var(--unex);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical, one-off costs</div></div>
        </div>
      </div>
    </div>
    <div style="text-align:center;padding:18px;font-family:var(--fs);font-style:italic;font-size:11.5px;color:var(--t3)">家計簿 · Your personal money journal · v6.0</div>
  </div>

</div><!-- /content -->

<!-- TAB BAR -->

<div class="tabbar">
  <div class="ti on" id="tab-journal" onclick="goTab('journal')"><div class="ti-ico">📔</div><div class="ti-lbl">Journal</div></div>
  <div class="ti" id="tab-budget" onclick="goTab('budget')"><div class="ti-ico">🎯</div><div class="ti-lbl">Budget</div></div>
  <div class="ti" id="tab-analytics" onclick="goTab('analytics')"><div class="ti-ico">📊</div><div class="ti-lbl">Analytics</div></div>
  <div class="ti" id="tab-income" onclick="goTab('income')"><div class="ti-ico">💰</div><div class="ti-lbl">Income</div></div>
  <div class="ti" id="tab-settings" onclick="goTab('settings')"><div class="ti-ico">⚙️</div><div class="ti-lbl">More</div></div>
</div>
</div><!-- /app -->

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<div class="toast" id="toast"></div>
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM -->

<div class="cf" id="cfDlg">
  <div class="cf-bg" onclick="closeCf()"></div>
  <div class="cf-box">
    <div class="cf-t" id="cfT">Delete entry?</div>
    <div class="cf-s" id="cfS">This action cannot be undone.</div>
    <div class="cf-acts"><button class="cfb cfb-c" onclick="closeCf()">Cancel</button><button class="cfb cfb-d" id="cfOk">Delete</button></div>
  </div>
</div>

<!-- ADD/EDIT EXPENSE -->

<div class="sheet" id="expSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="expShT">Add Expense</div><button class="sh-x" onclick="closeSheet('expSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="expBnr" style="display:none">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDT">Today</span></button>
      <div class="cal" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur">S$</div><input class="fa-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="expCat"></select></div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="pills" id="expPills">
        <div class="pill" data-t="needs" onclick="pickT(this,'needs')">🏠 Needs</div>
        <div class="pill" data-t="wants" onclick="pickT(this,'wants')">✨ Wants</div>
        <div class="pill" data-t="cult" onclick="pickT(this,'cult')">📚 Culture</div>
        <div class="pill" data-t="unex" onclick="pickT(this,'unex')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="expNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn" id="expSaveB" onclick="saveExp()">Save Expense</button>
    <button class="btn dng" id="expDelB" style="display:none" onclick="delExp()">🗑 Delete</button>
  </div>
</div>

<!-- ADD/EDIT INCOME -->

<div class="sheet" id="incSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" id="incShT" style="color:var(--inc)">Add Income</div><button class="sh-x" onclick="closeSheet('incSh')">✕</button></div>
  <div class="sh-body">
    <div class="edit-banner" id="incBnr" style="display:none;border-color:rgba(37,107,71,.25);background:var(--inc-bg);color:var(--inc)">✏️ Editing — update and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="dbtn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDT">Today</span></button>
      <div class="cal" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="fa-wr"><div class="fa-cur" style="color:var(--inc)">S$</div><input class="fa-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--inc)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label><select class="fse" id="incCat"></select></div>
    <div class="fg"><label class="flbl">Income Type</label><select class="fse" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select></div>
    <div class="fg"><label class="flbl">Notes</label><input class="fi" id="incNote" type="text" placeholder="Optional note…"/></div>
    <button class="btn inc" id="incSaveB" onclick="saveInc()">Save Income</button>
    <button class="btn dng" id="incDelB" style="display:none" onclick="delInc()">🗑 Delete</button>
  </div>
</div>

<!-- BUDGET EDIT -->

<div class="sheet" id="budgetEditSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">🎯 Set Budget</div><button class="sh-x" onclick="closeSheet('budgetEditSh')">✕</button></div>
  <div class="sh-body">
    <div class="fg" style="margin-bottom:10px">
      <label class="flbl">Month</label>
      <select class="fse" id="budMSel" onchange="renderBudgetEditBody(this.value)"></select>
    </div>
    <p style="font-size:12px;color:var(--t2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category. Saves per month independently.</p>
    <div id="budEditBody"></div>
    <button class="btn" style="margin-top:13px" onclick="saveBudget()">Save Budget</button>
  </div>
</div>

<!-- EXPENSE CATEGORIES -->

<div class="sheet" id="catSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl">Expense Categories</div><button class="sh-x" onclick="closeSheet('catSh')">✕</button></div><div class="sh-body" id="catBody"></div></div>

<!-- INCOME CATEGORIES -->

<div class="sheet" id="incCatSh"><div class="sh-hdl"></div><div class="sh-hdr"><div class="sh-ttl" style="color:var(--inc)">Income Categories</div><button class="sh-x" onclick="closeSheet('incCatSh')">✕</button></div><div class="sh-body" id="incCatBody"></div></div>

<!-- IMPORT -->

<div class="sheet" id="importSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl">Import Statement</div><button class="sh-x" onclick="closeSheet('importSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Upload a CSV or Excel (.xlsx) bank / card statement. Map the columns, then import.</p>
    <div class="it-tog"><button class="itb exp" id="itE" onclick="setIT('expense')">💸 Expenses</button><button class="itb" id="itI" onclick="setIT('income')">💰 Income</button></div>
    <div class="uz" id="upZ" onclick="document.getElementById('stmtF').click()" ondragover="event.preventDefault();this.classList.add('hov')" ondragleave="this.classList.remove('hov')" ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div><div class="uz-t">Tap to choose file<br><span style="color:var(--t3)">or drag & drop</span></div><div class="uz-s">CSV · XLSX · DBS · OCBC · UOB formats</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="s-ttl" style="padding:0 0 8px">Map Columns</div>
      <div class="cm-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="cm-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="cm-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="cm-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto-detect)</option></select></div>
      <div class="prev-b" id="prevB">
        <div style="font-size:10.5px;font-weight:600;color:var(--t2);letter-spacing:.5px;text-transform:uppercase;margin-bottom:6px">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="p-stats"><div class="pst"><div class="pst-v" id="stR">—</div><div class="pst-l">Rows</div></div><div class="pst"><div class="pst-v" id="stT">—</div><div class="pst-l">Total S$</div></div><div class="pst"><div class="pst-v" id="stS">—</div><div class="pst-l">Skipped</div></div></div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fse" id="impDef"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- DIVIDENDS -->

<div class="sheet" id="divSh">
  <div class="sh-hdl"></div>
  <div class="sh-hdr"><div class="sh-ttl" style="color:var(--pass)">📈 Pull Dividends</div><button class="sh-x" onclick="closeSheet('divSh')">✕</button></div>
  <div class="sh-body">
    <p style="font-size:12.5px;color:var(--t2);margin-bottom:12px;line-height:1.5">Paste InvestTracker dividend data (Date, Ticker, Amount per line) or upload the CSV export.</p>
    <div class="fg"><label class="flbl">Paste Data</label><textarea class="fi" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00"></textarea></div>
    <div style="text-align:center;margin:4px 0;font-size:11px;color:var(--t3)">— or —</div>
    <div class="uz" onclick="document.getElementById('divF').click()" style="padding:14px"><div class="uz-t">Upload InvestTracker CSV export</div></div>
    <div class="fg" style="margin-top:11px"><label class="flbl">Income Category</label><select class="fse" id="divCat"></select></div>
    <button class="btn" onclick="importDivs()">Import Dividends</button>
  </div>
</div>

<!-- Hidden inputs -->

<input type="file" id="stmtF" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divF"  accept=".csv,.txt"       style="display:none" onchange="handleDivF(event)"/>
<input type="file" id="backupIn" accept=".json"         style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   SERVICE WORKER — CACHE-BUSTING (inline, no external file)
   Uses channel messaging to force-refresh cached pages
═══════════════════════════════════════════════════ */
const SW_VERSION = 'kakeibo-v6.0';
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    // When a new SW is found, skip waiting and reload
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          nw.postMessage({type:'SKIP_WAITING'});
        }
      });
    });
  }).catch(()=>{});
  // Reload when new SW takes control
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!sessionStorage.getItem('sw_reloading')) {
      sessionStorage.setItem('sw_reloading','1');
      location.reload();
    }
  });
}

/* ═══════════════════════════════════════════════════
   DATA STORE  — key stays 'kakeibo_v4' to preserve user data
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EC = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'cult'},
  {id:'c11',name:'Self-Care',type:'cult'},{id:'c12',name:'Gym / Wellness',type:'cult'},
  {id:'c13',name:'Medical',type:'unex'},{id:'c14',name:'Repairs',type:'unex'},
  {id:'c15',name:'Tax',type:'unex'},
];
const DEF_IC = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BGT = {needs:2000,wants:800,cult:300,unex:500};

function loadDB() {
  try {
    const r = localStorage.getItem(SKEY);
    if (r) {
      const d = JSON.parse(r);
      // Migrate old type keys (culture→cult, unexpected→unex)
      const migrate = t => t==='culture'?'cult':t==='unexpected'?'unex':t;
      if (d.transactions) d.transactions.forEach(t=>{t.type=migrate(t.type);});
      if (d.expCats) d.expCats.forEach(c=>{c.type=migrate(c.type);});
      return d;
    }
  } catch(e) {}
  return {transactions:[],income:[],expCats:DEF_EC,incCats:DEF_IC,budgets:{...DEF_BGT},budgetsByMonth:{}};
}
function saveDB() { localStorage.setItem(SKEY, JSON.stringify(DB)); }
let DB = loadDB();
if (!DB.budgets) DB.budgets={...DEF_BGT};
if (!DB.budgetsByMonth) DB.budgetsByMonth={};
if (!DB.expCats) DB.expCats=DEF_EC;
if (!DB.incCats) DB.incCats=DEF_IC;

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calSt={};
let expKT='', editEId=null, editIId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];
let acMode='month';

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const N2 = n => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fS  = n => 'S$ '+N2(Math.abs(n));
const mk  = d => d.slice(0,7);
const yr  = d => d.slice(0,4);
const mlbl= k => { const [y,m]=k.split('-'); return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'}); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const EC  = id => DB.expCats.find(c=>c.id===id)||null;
const IC  = id => DB.incCats.find(c=>c.id===id)||null;
const KI  = {needs:'🏠',wants:'✨',cult:'📚',unex:'⚡'};
const KC  = {needs:'#3d6b5f',wants:'#a0521a',cult:'#5f4a8f',unex:'#8a6a18'};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dstr= d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pDS = s => { const [y,m,d]=s.split('-'); return new Date(+y,+m-1,+d); };
const fDD = d => d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

function allMonths() {
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  const n=new Date(); s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);
  return [...s].sort().reverse();
}
function allYears() {
  const s=new Set(allMonths().map(m=>yr(m)));
  return [...s].sort().reverse();
}
function monthsForYear(y) {
  return allMonths().filter(m=>m.startsWith(y));
}
function ensureSel() {
  const ms=allMonths();
  if (!selMonth||!ms.includes(selMonth)) {
    const n=new Date(); const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function ytdMs() { const y=new Date().getFullYear().toString(); return allMonths().filter(m=>m.startsWith(y)); }
function ytdE() { return DB.transactions.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0); }
function ytdI() { return DB.income.filter(t=>ytdMs().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0); }

function getBudget(monthKey) {
  if (DB.budgetsByMonth&&DB.budgetsByMonth[monthKey]) return DB.budgetsByMonth[monthKey];
  return DB.budgets||DEF_BGT;
}

/* ── Year/Month dropdown builder ── */
function buildYMSels(yearId, monthId, defaultMonth, onchange) {
  const yrs=allYears();
  const ySel=document.getElementById(yearId);
  const mSel=document.getElementById(monthId);
  if (!ySel||!mSel) return;
  const curY=defaultMonth?yr(defaultMonth):yrs[0];
  ySel.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
  function rebuildMonths() {
    const y=ySel.value;
    const ms=monthsForYear(y);
    const curM=defaultMonth&&mk(defaultMonth).startsWith(y)?mk(defaultMonth):ms[0]||`${y}-01`;
    mSel.innerHTML=ms.length?ms.map(m=>`<option value="${m}"${m===curM?' selected':''}>${mlbl(m)}</option>`).join(''):`<option value="${y}-01">No data</option>`;
    if(onchange) onchange();
  }
  ySel.onchange=()=>{rebuildMonths();};
  mSel.onchange=()=>{if(onchange)onchange();};
  rebuildMonths();
}
function getSelMonth(yearId, monthId) {
  const mSel=document.getElementById(monthId);
  return mSel?mSel.value:selMonth;
}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t) {
  activeTab=t;
  document.querySelectorAll('.ti').forEach(el=>el.classList.remove('on'));
  document.getElementById('tab-'+t).classList.add('on');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('on'));
  document.getElementById('pg-'+t).classList.add('on');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--inc)';fab.style.boxShadow='0 5px 18px rgba(37,107,71,.35)';}
    else{fab.style.background='var(--acc)';fab.style.boxShadow='0 5px 18px rgba(160,82,26,.38)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIId=null;openSheet('incSh');}
  else{editEId=null;openSheet('expSh');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureSel();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'Today';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics') renderAnalytics();
  if(activeTab==='income')    renderIncome();
}
function goToday(){
  const n=new Date(); selMonth=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  renderAll();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=allMonths(); ensureSel();
  ['mScroll','iMScroll'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
    // Scroll active chip into view
    const active=el.querySelector('.mchip.on');
    if(active) setTimeout(()=>active.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),50);
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureSel();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;
  document.getElementById('hLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('hNet');
  hn.textContent=(net<0?'−':'')+fS(net);
  hn.className='h-net '+(net>=0?'pos':'neg');
  document.getElementById('hInc').textContent=N2(totI);
  document.getElementById('hExp').textContent=N2(totE);
  document.getElementById('hYTD').textContent=N2(ytdI()-ytdE());
  document.getElementById('hYTDE').textContent=N2(ytdE());
  ['needs','wants','cult','unex'].forEach(t=>{
    const its=txns.filter(x=>{const c=EC(x.catId);return c&&c.type===t;});
    const sum=its.reduce((s,i)=>s+i.amount,0);
    const map={needs:'N',wants:'W',cult:'C',unex:'U'};
    document.getElementById('kk'+map[t]).textContent=N2(sum);
    document.getElementById('kk'+map[t]+'c').textContent=its.length+' item'+(its.length!==1?'s':'');
  });
  renderTxList('txList',txns,false);
}

/* ── Generic transaction list renderer ── */
function renderTxList(cid, txns, isInc) {
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  // Group by date
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    const dlbl=d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short'});
    g.innerHTML=`<div class="tx-grp-hdr">${dlbl}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml,kcls;
      if(isInc){
        const cat=IC(tx.catId); type='income'; ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active Income':'Passive Income');
        amtHtml=`+${N2(tx.amount)}`;kcls='income';
      }else{
        const cat=EC(tx.catId); kcls=cat?cat.type:'needs';
        ico=KI[kcls]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(kcls==='needs'?'Needs':kcls==='wants'?'Wants':kcls==='cult'?'Culture':'Unexpected');
        amtHtml=`−${N2(tx.amount)}`;
      }
      const did=isInc?`i-${tx.id}`:`e-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-row ${kcls}" id="${did}"
             ontouchstart="swS(event,'${did}')" ontouchmove="swM(event,'${did}')" ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-right">
            <div class="tx-amt">${amtHtml}</div>
          </div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureSel();
  // Init year/month selects if not done
  buildYMSels('bYearSel','bMonthSel',selMonth,()=>{
    const m=getSelMonth('bYearSel','bMonthSel');
    renderBvsaTable(m); renderBvaChart(m);
  });
  const m=getSelMonth('bYearSel','bMonthSel')||selMonth;
  renderBvsaTable(m);
  renderBvaChart(m);
}

function renderBvsaTable(monthKey){
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const types=['needs','wants','cult','unex'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'};
  let totB=0,totA=0;
  const tbody=document.getElementById('bvsaBody'); tbody.innerHTML='';
  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgt[type])||0;
    const dev=act-bv; const pct=bv>0?(dev/bv*100):null;
    totB+=bv; totA+=act;
    const cls=dev>0?'ov':dev<0?'un':'ze';
    const sign=dev>=0?'+':'−';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="kk-name"><div class="kk-dot" style="background:${KC[type]}"></div>${labels[type]}</div></td>
      <td>${bv>0?N2(bv):'—'}</td>
      <td style="color:${act>bv&&bv>0?'var(--over)':'inherit'}">${N2(act)}</td>
      <td><div class="dv ${cls}">
        <span class="dv-a">${bv>0?sign+N2(Math.abs(dev)):'—'}</span>
        <span class="dv-p">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });
  const tdev=totA-totB; const tpct=totB>0?(tdev/totB*100):null;
  const tcls=tdev>0?'ov':tdev<0?'un':'ze';
  const tr=document.createElement('tr'); tr.className='tot';
  tr.innerHTML=`<td>Total</td><td>${totB>0?N2(totB):'—'}</td><td style="color:${tdev>0?'var(--over)':'inherit'}">${N2(totA)}</td>
    <td><div class="dv ${tcls}"><span class="dv-a">${totB>0?(tdev>=0?'+':'−')+N2(Math.abs(tdev)):'—'}</span><span class="dv-p">${tpct!==null?(tpct>=0?'+':'')+tpct.toFixed(2)+'%':'—'}</span></div></td>`;
  tbody.appendChild(tr);
}

function renderBvaChart(monthKey){
  const svg=document.getElementById('bvaSvg');
  const lg=document.getElementById('bvaLg');
  if(!svg||!lg)return;
  const types=['needs','wants','cult','unex'];
  const labels={needs:'Needs',wants:'Wants',cult:'Culture',unex:'Unexpect.'};
  const txns=DB.transactions.filter(t=>mk(t.date)===monthKey);
  const bgt=getBudget(monthKey);
  const acts=types.map(t=>txns.filter(tx=>{const c=EC(tx.catId);return c&&c.type===t;}).reduce((s,x)=>s+x.amount,0));
  const bgts=types.map(t=>parseFloat(bgt[t])||0);
  const maxV=Math.max(...acts,...bgts,1);
  const W=310,H=150,PAD={t:10,r:8,b:30,l:40};
  const iW=W-PAD.l-PAD.r,iH=H-PAD.t-PAD.b;
  const gW=iW/types.length, bW=gW*.5;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('height',H);
  let s='';
  [0,.25,.5,.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.12)" stroke-width=".6"/>`;
    const lv=maxV*p; const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${(parseFloat(yv)+3.5).toFixed(1)}" text-anchor="end" font-size="7.5" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".7"/>`;
  types.forEach((t,i)=>{
    const bx=PAD.l+i*gW+gW/2;
    const act=acts[i],bv=bgts[i];
    const aH=Math.max(act/maxV*iH,act>0?2:0);
    const barX=(bx-bW/2).toFixed(1), barY=(PAD.t+iH-aH).toFixed(1);
    s+=`<rect x="${barX}" y="${barY}" width="${bW.toFixed(1)}" height="${aH.toFixed(1)}" rx="3" fill="${KC[t]}" opacity=".82"/>`;
    if(aH>14) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)+aH-4).toFixed(1)}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(parseFloat(barY)-2).toFixed(1)}" text-anchor="middle" font-size="7" fill="${KC[t]}" font-family="'IBM Plex Mono',monospace">${N2(act)}</text>`;
    if(bv>0){
      const ly=(PAD.t+iH-bv/maxV*iH).toFixed(1);
      const lx1=(bx-gW*.44).toFixed(1),lx2=(bx+gW*.44).toFixed(1);
      s+=`<line x1="${lx1}" y1="${ly}" x2="${lx2}" y2="${ly}" stroke="${KC[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${ly}" r="2.5" fill="${KC[t]}"/>`;
    }
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t]}</text>`;
  });
  svg.innerHTML=s;
  lg.innerHTML=`<div class="clg-item"><div class="clg-bar" style="background:rgba(107,90,68,.6)"></div>Actual</div><div class="clg-item"><div class="clg-line" style="color:rgba(107,90,68,.5)"></div>Budget</div>`+
    types.map(t=>`<div class="clg-item"><div class="clg-bar" style="background:${KC[t]};opacity:.8"></div>${labels[t]}</div>`).join('');
}

/* ── Budget edit ── */
function openBudgetEdit(){
  const msel=document.getElementById('budMSel');
  const ms=allMonths(); ensureSel();
  // Include next 3 months
  const lastMs=ms[0]||selMonth; const [ly,lm]=lastMs.split('-').map(Number);
  const future=[];
  for(let i=1;i<=3;i++){let m=lm+i,y=ly;if(m>12){m-=12;y++;}future.unshift(`${y}-${String(m).padStart(2,'0')}`);}
  const all=[...future,...ms];
  msel.innerHTML=all.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}
function renderBudgetEditBody(mKey){
  const bgt=getBudget(mKey);
  const body=document.getElementById('budEditBody');
  body.innerHTML=['needs','wants','cult','unex'].map(t=>`
    <div class="be-row">
      <div class="be-dot" style="background:${KC[t]}"></div>
      <div class="be-lbl">${{needs:'🏠 Needs',wants:'✨ Wants',cult:'📚 Culture',unex:'⚡ Unexpected'}[t]}</div>
      <input class="be-inp" id="bi_${t}" type="number" inputmode="decimal" value="${bgt[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}
function saveBudget(){
  const msel=document.getElementById('budMSel');
  const mKey=msel?msel.value:selMonth;
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  DB.budgetsByMonth[mKey]={};
  ['needs','wants','cult','unex'].forEach(t=>{
    DB.budgetsByMonth[mKey][t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgets=DB.budgetsByMonth[mKey];
  saveDB(); closeSheet('budgetEditSh');
  renderBudget(); toast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
function renderAnalytics(){
  buildAcSelectors();
  updateAcCharts();
  buildYMSels('ntYearSel',null,selMonth,renderNetTable);
  // For net table we don't need a month sel - handled inside
  const ntYSel=document.getElementById('ntYearSel');
  if(ntYSel) ntYSel.onchange=renderNetTable;
  renderNetTable();
  buildYMSels('cbYearSel','cbMonthSel',selMonth,renderCatBars);
  renderCatBars();
}

function setAcMode(m){
  acMode=m;
  document.getElementById('acM').classList.toggle('on',m==='month');
  document.getElementById('acA').classList.toggle('on',m==='accum');
  ['acY2','acM2','acToLbl'].forEach(id=>{ const el=document.getElementById(id); if(el)el.style.display=m==='accum'?'':'none'; });
  updateAcCharts();
}

function buildAcSelectors(){
  const yrs=allYears(); const ms=allMonths(); ensureSel();
  const curY=yr(selMonth); const curM=selMonth;
  ['acY1','acY2'].forEach(id=>{
    const el=document.getElementById(id); if(!el)return;
    el.innerHTML=yrs.map(y=>`<option value="${y}"${y===curY?' selected':''}>${y}</option>`).join('');
    el.onchange=updateAcCharts;
  });
  function fillMs(yid,mid,defM){
    const ySel=document.getElementById(yid),mSel=document.getElementById(mid); if(!ySel||!mSel)return;
    const ms2=monthsForYear(ySel.value);
    mSel.innerHTML=ms2.map(m=>`<option value="${m}"${m===defM?' selected':''}>${mlbl(m)}</option>`).join('')||`<option value="${ySel.value}-01">No data</option>`;
    mSel.onchange=updateAcCharts;
  }
  fillMs('acY1','acM1',curM);
  fillMs('acY2','acM2',ms[Math.floor(ms.length/2)]||curM);
}

function getAcData(){
  const m1=document.getElementById('acM1')?.value||selMonth;
  if(acMode==='month'){
    return {txns:DB.transactions.filter(t=>mk(t.date)===m1), incs:DB.income.filter(t=>mk(t.date)===m1), lbl:mlbl(m1)};
  }
  const m2=document.getElementById('acM2')?.value||m1;
  const [lo,hi]=[m1,m2].sort();
  return {txns:DB.transactions.filter(t=>mk(t.date)>=lo&&mk(t.date)<=hi), incs:DB.income.filter(t=>mk(t.date)>=lo&&mk(t.date)<=hi), lbl:`${mlbl(lo)} → ${mlbl(hi)}`};
}

function updateAcCharts(){
  const {txns,incs,lbl}=getAcData();
  const tE=txns.reduce((s,t)=>s+t.amount,0);
  const tI=incs.reduce((s,i)=>s+i.amount,0);
  const net=tI-tE;
  document.getElementById('acInc').textContent=N2(tI);
  document.getElementById('acExp').textContent=N2(tE);
  const nEl=document.getElementById('acNet');
  nEl.textContent=(net<0?'−':'')+N2(Math.abs(net));
  nEl.className='ac-sv '+(net>=0?'pos':'neg');
  // Expense pie by KK type
  const kk={needs:{v:0,n:'🏠 Needs',c:'#3d6b5f'},wants:{v:0,n:'✨ Wants',c:'#a0521a'},cult:{v:0,n:'📚 Culture',c:'#5f4a8f'},unex:{v:0,n:'⚡ Unexpected',c:'#8a6a18'}};
  txns.forEach(t=>{const c=EC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  const ePie=Object.values(kk).filter(d=>d.v>0).map(d=>({name:d.n,value:d.v,color:d.c}));
  drawPie('ePieSvg','ePieLgnd','ePieCtr',ePie,fS(tE),'Expenses');
  // Income pie by category
  const iCats={};
  const ICLRS=['#256b47','#185880','#5a6e1e','#5a3a7a','#6e3a1a','#1a5e6e'];
  incs.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';if(!iCats[n])iCats[n]=0;iCats[n]+=i.amount;});
  const iPie=Object.entries(iCats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:ICLRS[i%ICLRS.length]}));
  drawPie('iPieSvg','iPieLgnd','iPieCtr',iPie,fS(tI),'Income');
}

function drawPie(svgId,lgndId,ctrId,data,centerAmt,centerLbl){
  const svg=document.getElementById(svgId),lg=document.getElementById(lgndId),ct=document.getElementById(ctrId);
  if(!svg||!lg||!ct)return;
  svg.innerHTML='';lg.innerHTML='';
  ct.innerHTML=`<div class="pie-ca">${centerAmt}</div><div class="pie-cl">${centerLbl}</div>`;
  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    svg.innerHTML='<circle cx="55" cy="55" r="42" fill="none" stroke="rgba(139,118,90,.15)" stroke-width="14"/>';
    lg.innerHTML='<div style="color:var(--t3);font-size:11px;padding:4px">No data</div>'; return;
  }
  const cx=55,cy=55,r=42,sw=14,circ=2*Math.PI*r;
  let off=0;
  data.forEach(d=>{
    const pct=d.value/total, dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-off*circ).toFixed(3));
    svg.appendChild(c); off+=pct;
  });
  const h=document.createElementNS('http://www.w3.org/2000/svg','circle');
  h.setAttribute('cx',cx);h.setAttribute('cy',cy);h.setAttribute('r',r-sw/2-3);h.setAttribute('fill','var(--card)');
  svg.appendChild(h);
  lg.innerHTML=data.map(d=>`
    <div class="pie-lr">
      <div class="pie-ld" style="background:${d.color}"></div>
      <div class="pie-ln">${esc(d.name)}</div>
      <div class="pie-lp">${(d.value/total*100).toFixed(1)}%</div>
      <div class="pie-la">${N2(d.value)}</div>
    </div>`).join('');
}

function renderNetTable(){
  const ntYSel=document.getElementById('ntYearSel');
  const y=ntYSel?ntYSel.value:(new Date().getFullYear().toString());
  const ms=monthsForYear(y).slice().sort(); // Jan→Dec
  const tbody=document.getElementById('ntBody'); if(!tbody)return;
  tbody.innerHTML='';
  let cumNet=0;
  ms.forEach(m=>{
    const exp=DB.transactions.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const inc=DB.income.filter(t=>mk(t.date)===m).reduce((s,t)=>s+t.amount,0);
    const net=inc-exp; cumNet+=net;
    const tr=document.createElement('tr');
    if(m===selMonth) tr.className='hi';
    tr.innerHTML=`<td>${mlbl(m)}</td><td class="pos">${N2(inc)}</td><td class="${exp?'neg':''}">${N2(exp)}</td><td class="${net>=0?'pos':'neg'}">${net<0?'−':''}${N2(Math.abs(net))}</td><td class="${cumNet>=0?'pos':'neg'}">${cumNet<0?'−':''}${N2(Math.abs(cumNet))}</td>`;
    tbody.appendChild(tr);
  });
  // Year total row
  const yExp=DB.transactions.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yInc=DB.income.filter(t=>yr(t.date)===y).reduce((s,t)=>s+t.amount,0);
  const yNet=yInc-yExp;
  const fr=document.getElementById('ntFoot'); if(fr){
    fr.innerHTML=`<td><strong>${y} Total</strong></td><td class="pos"><strong>${N2(yInc)}</strong></td><td class="neg"><strong>${N2(yExp)}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td><td class="${yNet>=0?'pos':'neg'}"><strong>${yNet<0?'−':''}${N2(Math.abs(yNet))}</strong></td>`;
  }
}

function renderCatBars(){
  const m=getSelMonth('cbYearSel','cbMonthSel')||selMonth;
  const cats={};
  DB.transactions.filter(t=>mk(t.date)===m).forEach(t=>{
    const c=EC(t.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+t.amount;
  });
  const el=document.getElementById('catBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No expense data</div>';return;}
  el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--wants)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncome(){
  ensureSel();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('iLbl').textContent=mlbl(selMonth);
  document.getElementById('hIncT').textContent=fS(tot);
  document.getElementById('hAct').textContent=N2(act);
  document.getElementById('hPas').textContent=N2(pas);
  document.getElementById('hIYTD').textContent=N2(ytdI());
  document.getElementById('hINYTD').textContent=N2(ytdI()-ytdE());
  const cats={};
  items.forEach(i=>{const c=IC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars'); if(!el)return;
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--t3);font-size:12px;padding:4px">No income data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="br-row"><div class="br-l">${esc(n)}</div><div class="br-tr"><div class="br-f" style="width:${(v/max*100).toFixed(1)}%;background:var(--inc)"></div></div><div class="br-v">${N2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calSt[id]={y:date.getFullYear(),m:date.getMonth(),sel:date,cb};drawCal(id);}
function drawCal(id){
  const s=calSt[id]; if(!s)return;
  const el=document.getElementById(id); if(!el)return;
  const {y,m,sel}=s;
  const fd=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  const today=new Date();
  const ml=new Date(y,m).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-h"><button class="cal-nv" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nv" onclick="calNv('${id}',1)">›</button></div><div class="cal-g">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d emp"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===y&&today.getMonth()===m&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===y&&sel.getMonth()===m&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' tod':''}${iS?' sel':''}" onclick="calPk('${id}',${y},${m},${d})">${d}</div>`;
  }
  h+='</div>'; el.innerHTML=h;
}
function calNv(id,d){const s=calSt[id];s.m+=d;if(s.m<0){s.m=11;s.y--;}if(s.m>11){s.m=0;s.y++;}drawCal(id);}
function calPk(id,y,m,d){const s=calSt[id];s.sel=new Date(y,m,d);s.cb(s.sel);drawCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSh')    prepExp();
  if(id==='incSh')    prepInc();
  if(id==='catSh')    renderCatSh();
  if(id==='incCatSh') renderIncCatSh();
  if(id==='budgetEditSh') openBudgetEdit();
  if(id==='divSh')    prepDivSh();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  if(!document.querySelectorAll('.sheet.on').length) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense sheet ── */
function prepExp(){
  const isE=editEId!==null;
  document.getElementById('expShT').textContent=isE?'Edit Expense':'Add Expense';
  document.getElementById('expSaveB').textContent=isE?'Update Expense':'Save Expense';
  document.getElementById('expBnr').style.display=isE?'':'none';
  document.getElementById('expDelB').style.display=isE?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KI[c.type]||''} ${c.name}</option>`;});
  sel.onchange=()=>{const c=EC(sel.value);if(c)setType(c.type);};
  if(isE){
    const tx=DB.transactions.find(t=>t.id===editEId); if(!tx)return;
    expDate=pDS(tx.date);
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId; setType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDT').textContent=fDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on')); expKT='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDT').textContent=fDD(d);});
}
function setType(t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKT=t;}
function pickT(el,t){document.querySelectorAll('#expPills .pill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKT=t;}

/* ── Income sheet ── */
function prepInc(){
  const isE=editIId!==null;
  document.getElementById('incShT').textContent=isE?'Edit Income':'Add Income';
  document.getElementById('incSaveB').textContent=isE?'Update Income':'Save Income';
  document.getElementById('incBnr').style.display=isE?'':'none';
  document.getElementById('incDelB').style.display=isE?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select category…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isE){
    const item=DB.income.find(i=>i.id===editIId); if(!item)return;
    incDate=pDS(item.date);
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDT').textContent=fDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value=''; document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDT').textContent=fDD(d);});
}

/* ── Edit tap ── */
function editExp(id){
  const el=document.getElementById('e-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editEId=id; openSheet('expSh');
}
function editInc(id){
  const el=document.getElementById('i-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIId=id; openSheet('incSh');
}

/* ── Save ── */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  const cat=EC(catId); const type=cat?cat.type:(expKT||'needs');
  if(editEId){
    const i=DB.transactions.findIndex(t=>t.id===editEId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    toast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate)); toast('✓ Expense saved','ok');
  }
  saveDB(); closeSheet('expSh'); renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){toast('Enter a valid amount','err');return;}
  if(!catId){toast('Select a category','err');return;}
  if(editIId){
    const i=DB.income.findIndex(x=>x.id===editIId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    toast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate)); toast('✓ Income saved','ok');
  }
  saveDB(); closeSheet('incSh'); renderAll();
}
function delExp(){showCf('Delete expense?','This entry will be removed permanently.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editEId);saveDB();closeSheet('expSh');renderAll();toast('Deleted','ok');});}
function delInc(){showCf('Delete income?','This entry will be removed permanently.',()=>{DB.income=DB.income.filter(i=>i.id!==editIId);saveDB();closeSheet('incSh');renderAll();toast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE TO DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,scx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;scx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault(); scx=e.touches[0].clientX;
  const sh=sx-scx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,80)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-scx; const el=document.getElementById(id);
  if(dx>65){
    if(el)el.style.transform='translateX(-80px)';
    const rid=id.replace(/^(e-|i-)/,'');
    showCf('Delete entry?','This cannot be undone.',
      ()=>{if(isInc)DB.income=DB.income.filter(i=>i.id!==rid);else DB.transactions=DB.transactions.filter(t=>t.id!==rid);saveDB();renderAll();toast('Deleted','ok');},
      ()=>{if(el)el.style.transform='';}
    );
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showCf(t,s,ok,cx){_cfOk=ok;_cfCx=cx||null;document.getElementById('cfT').textContent=t;document.getElementById('cfS').textContent=s;document.getElementById('cfDlg').classList.add('on');}
function closeCf(){document.getElementById('cfDlg').classList.remove('on');if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;}
document.getElementById('cfOk').onclick=()=>{document.getElementById('cfDlg').classList.remove('on');if(_cfOk){_cfOk();_cfOk=null;}};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
function renderCatSh(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${KC[c.type]||'#888'}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chEC('${c.id}',this.value)">
        ${['needs','wants','cult','unex'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}
      </select>
      <button class="cm-del" onclick="rmEC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="ncn" placeholder="New category…" type="text"/><select class="fse" id="nct" style="width:100px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="cult">📚 Culture</option><option value="unex">⚡ Unexpected</option></select><button class="add-b" onclick="addEC()">Add</button></div>`;
  body.innerHTML=h;
}
function chEC(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSh();}}
function rmEC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSh();renderAll();}
function addEC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){toast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSh();toast('✓ Added','ok');}

function renderIncCatSh(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--inc)':'var(--pass)';
    h+=`<div class="cm-r"><div class="cm-dot" style="background:${clr}"></div>
      <div style="flex:1"><div class="cm-n">${esc(c.name)}</div><div class="cm-t" style="color:${clr}">${c.type}</div></div>
      <select class="fse" style="width:auto;font-size:11.5px;padding:5px 24px 5px 7px" onchange="chIC('${c.id}',this.value)">
        <option value="active"${c.type==='active'?' selected':''}>Active</option>
        <option value="passive"${c.type==='passive'?' selected':''}>Passive</option>
      </select>
      <button class="cm-del" onclick="rmIC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-r"><input class="add-i" id="nin" placeholder="New income category…" type="text"/><select class="fse" id="nit" style="width:95px;font-size:11.5px;padding:7px 24px 7px 7px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-b inc" onclick="addIC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIC(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSh();}}
function rmIC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSh();}
function addIC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){toast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSh();toast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   IMPORT (CSV / XLSX) — ROBUST PARSER
═══════════════════════════════════════════════════ */
function setIT(t){
  impType=t;
  document.getElementById('itE').className='itb'+(t==='expense'?' exp':'');
  document.getElementById('itI').className='itb'+(t==='income'?' inc':'');
  updImpCat();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZ').classList.remove('hov');const f=e.dataTransfer.files[0];if(f)procFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)procFile(f);e.target.value='';}
function procFile(f){
  const n=f.name.toLowerCase();
  if(n.endsWith('.csv')){const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);}
  else if(n.endsWith('.xlsx')||n.endsWith('.xls')){const r=new FileReader();r.onload=ev=>parseXLSX(ev.target.result);r.readAsArrayBuffer(f);}
  else toast('Upload CSV or Excel file','err');
}
function parseCSV(text){
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n'); let hi=0;
  while(hi<lines.length&&!lines[hi].trim())hi++;
  if(hi>=lines.length){toast('Empty file','err');return;}
  stmtHdrs=csvSplit(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim())continue;
    const vals=csvSplit(lines[i]);
    if(vals.every(v=>!v.trim()))continue;
    const row={};stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){toast('No data rows','err');return;}
  showMapper();
}
function csvSplit(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}
    else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);return res.map(s=>s.replace(/^"|"$/g,''));
}
async function parseXLSX(buf){
  toast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const sk=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const rows=parseSheetXML(zip[sk]||'',ss);
    if(!rows.length){toast('No sheet data','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){toast('No data rows','err');return;}
    showMapper();
  }catch(e){toast('Excel error — try CSV export','err');}
}
async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf),files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true),csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true),exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl,cd=bytes.slice(ds,ds+csz);
    if(comp===0)files[fn]=new TextDecoder().decode(cd);
    else if(comp===8&&typeof DecompressionStream!=='undefined'){
      try{const d=new DecompressionStream('deflate-raw');const w=d.writable.getWriter(),r=d.readable.getReader();w.write(cd);w.close();
        const ch=[];let done=false;while(!done){const{value,done:dd}=await r.read();if(dd)done=true;else ch.push(value);}
        const tot=ch.reduce((s,c)=>s+c.length,0),out=new Uint8Array(tot);let pos=0;
        ch.forEach(c=>{out.set(c,pos);pos+=c.length;});files[fn]=new TextDecoder().decode(out);}catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}
function parseSSXML(xml){if(!xml)return[];const res=[];const re=/<si>([\s\S]*?)<\/si>/g;let m;while((m=re.exec(xml))!==null){const t=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));res.push(t.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));}return res;}
function parseSheetXML(xml,ss){if(!xml)return[];const rows=[];const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;while((rm=rRe.exec(xml))!==null){const cells=[];const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;while((cm=cRe.exec(rm[1]))!==null){const t=(cm[1].match(/\bt="([^"]+)/)||[])[1]||'';const v=(cm[2].match(/<v>([^<]*)<\/v>/)||[])[1]||'';const fi=(cm[2].match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';cells.push(fi||(t==='s'?ss[parseInt(v)]||'':v));}if(cells.length)rows.push(cells);}return rows;}

function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  updImpCat(); renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCat(){
  const sel=document.getElementById('impDef'); if(!sel)return;
  sel.innerHTML=(impType==='income'?DB.incCats:DB.expCats).map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}
function colV(row,sid){const idx=parseInt(document.getElementById(sid).value);return isNaN(idx)?'':String(Object.values(row)[idx]||'').trim();}

function parseAmt(s){
  if(!s)return 0; let str=String(s).trim();
  if(!str||str==='—'||str==='-')return 0;
  const neg=str.startsWith('(')||str.startsWith('-');
  str=str.replace(/[^0-9.,]/g,'');if(!str)return 0;
  const lc=str.lastIndexOf(','),ld=str.lastIndexOf('.');
  if(lc>ld)str=str.replace(/\./g,'').replace(',','.');else str=str.replace(/,/g,'');
  const n=parseFloat(str);return isNaN(n)?0:(neg?-Math.abs(n):n);
}
function parseDt(s){
  if(!s)return null; let str=String(s).trim().replace(/^"|"$/g,'');if(!str)return null;
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{const[,a,b,y]=m;const yr2=y.length===2?'20'+y:y;return`${yr2}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;}}
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{const yr2=m[3].length===2?'20'+m[3]:m[3];return`${yr2}-${mo[m[2].toLowerCase().slice(0,3)]||'01'}-${m[1].padStart(2,'0')}`;}}
  const serial=parseFloat(str);if(!isNaN(serial)&&serial>1000&&serial<100000){const d=new Date((serial-25569)*86400*1000);if(!isNaN(d.getTime()))return dstr(d);}
  const nd=new Date(str);if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}
function renderPreview(){
  document.getElementById('prevB').className='prev-b on';
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(r=>{const a=parseAmt(colV(r,'mAmt')),d=parseDt(colV(r,'mDate'));if(d&&a!==0){valid++;total+=Math.abs(a);}else skipped++;});
  document.getElementById('prevCt').textContent=`(${valid}/${parsedRows.length})`;
  document.getElementById('stR').textContent=valid;
  document.getElementById('stT').textContent=N2(total);
  document.getElementById('stS').textContent=skipped;
  document.getElementById('prevRows').innerHTML=parsedRows.slice(0,5).map(r=>{
    const d=parseDt(colV(r,'mDate'))||'?',de=colV(r,'mDesc')||'—',a=parseAmt(colV(r,'mAmt'));
    return`<div class="prev-r"><div class="prev-dt">${d}</div><div class="prev-de">${esc(de)}</div><div class="prev-am ${impType==='income'?'ia':'ea'}">${impType==='income'?'+':'−'}${N2(Math.abs(a))}</div></div>`;
  }).join('');
}

const EXP_KW=[[/grab|gojek|taxi|mrt|bus|ez.link|transport/i,'Transport'],[/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart/i,'Groceries'],[/restaurant|cafe|kopi|hawker|food|mcdonald|kfc|subway|dining/i,'Dining Out'],[/netflix|spotify|cinema|shaw|cathay|movie|entertainment/i,'Entertainment'],[/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|dental/i,'Medical'],[/insurance|prudential|aia|great.eastern/i,'Insurance'],[/book|course|education|udemy|skillsfuture/i,'Books & Edu'],[/gym|fitness|yoga|wellness|spa/i,'Gym / Wellness'],[/iras|tax/i,'Tax'],[/repair|renovation/i,'Repairs']];
const INC_KW=[[/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],[/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],[/bonus/i,'Bonus']];

function doImport(){
  const defCat=document.getElementById('impDef').value;
  let added=0,skipped=0;
  parsedRows.forEach(r=>{
    const dt=parseDt(colV(r,'mDate')),amt=parseAmt(colV(r,'mAmt')),desc=colV(r,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCat;
    if(impType==='expense'){
      for(const[re,nm] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:EC(catId)?.type||'needs',note:desc});
    }else{
      for(const[re,nm] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===nm);if(f){catId=f.id;break;}}}
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:IC(catId)?.type||'active',note:desc});
    }
    added++;
  });
  saveDB(); closeSheet('importSh'); renderAll();
  toast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   DIVIDENDS
═══════════════════════════════════════════════════ */
function prepDivSh(){
  const sel=document.getElementById('divCat'); sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivF(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{document.getElementById('divPaste').value=ev.target.result;};r.readAsText(f);e.target.value='';}
function importDivs(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCat').value;
  if(!raw){toast('Paste or upload data','err');return;}
  let added=0,skipped=0;
  raw.split(/\r?\n/).forEach(line=>{
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/))return;
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{if(!dt){const pd=parseDt(p);if(pd)dt=pd;}if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);if(!desc&&isNaN(parseFloat(p))&&!parseDt(p))desc=p;});
    if(!dt||!amt){skipped++;return;}
    if(DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId)){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSh');renderAll();
  toast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   BACKUP
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(u);
  toast('✓ Exported','ok');
}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);
      if(d.transactions!==undefined){
        DB=d;if(!DB.budgets)DB.budgets={...DEF_BGT};if(!DB.budgetsByMonth)DB.budgetsByMonth={};
        saveDB();renderAll();toast('✓ Backup restored','ok');
      }else toast('Invalid backup file','err');
    }catch{toast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let _tt;
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(_tt);_tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal')&&!e.target.closest('.dbtn'))
    document.querySelectorAll('.cal.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>


<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<link rel="manifest" href="manifest.json"/>
<link rel="apple-touch-icon" href="icon-192.png"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
/* ══════════════════════════════════════
   DESIGN TOKENS — CHAMPAGNE EARTHY THEME
══════════════════════════════════════ */
:root{
  /* Backgrounds — warm champagne */
  --bg:        #f5efe6;
  --bg2:       #ede5d8;
  --bg3:       #e3d9c8;
  --bg4:       #d4c8b4;
  --bg-card:   #faf6f0;
  --bg-deep:   #c8b99a;

/* Borders */
–border:    rgba(139,118,90,0.18);
–border2:   rgba(139,118,90,0.32);

/* Text */
–text:      #2d2417;
–text2:     #6b5a44;
–text3:     #9c8a73;
–text-inv:  #faf6f0;

/* Kakeibo accent palette */
–needs:     #4a7c6f;   /* teal-green */
–needs-bg:  rgba(74,124,111,0.10);
–wants:     #b5601a;   /* burnt sienna */
–wants-bg:  rgba(181,96,26,0.10);
–culture:   #7055a0;   /* muted purple */
–culture-bg:rgba(112,85,160,0.10);
–unexpected:#a07820;   /* amber-gold */
–unexpected-bg:rgba(160,120,32,0.10);

/* Income */
–income:    #2e7d55;
–income-bg: rgba(46,125,85,0.10);
–passive:   #1e6a8a;
–passive-bg:rgba(30,106,138,0.10);

/* Semantic */
–positive:  #2e7d55;
–negative:  #b03a2e;
–accent:    #b5601a;
–gold:      #a07820;

/* Budget deviation */
–over:      #b03a2e;
–over-bg:   rgba(176,58,46,0.08);
–under:     #2e7d55;
–under-bg:  rgba(46,125,85,0.08);

/* Layout */
–radius:    14px;
–radius-sm: 9px;
–tab-h:     58px;
–header-h:  62px;
–safe-top:  env(safe-area-inset-top,0px);
–safe-bot:  env(safe-area-inset-bottom,0px);

/* Typography */
–font-serif: ‘Lora’, Georgia, serif;
–font-sans:  ‘IBM Plex Sans’, ‘Helvetica Neue’, sans-serif;
–font-mono:  ‘IBM Plex Mono’, ‘Courier New’, monospace;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{height:100%}
body{
font-family:var(–font-sans);
background:var(–bg);
color:var(–text);
height:100%;
overflow:hidden;
-webkit-font-smoothing:antialiased;
-webkit-tap-highlight-color:transparent;
user-select:none;
font-size:14px;
line-height:1.5;
}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(–bg4);border-radius:3px}

/* ══════════════════════════════════════
SHELL
══════════════════════════════════════ */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}

.header{
flex-shrink:0;
height:calc(var(–header-h) + var(–safe-top));
padding-top:var(–safe-top);
background:var(–bg);
border-bottom:1px solid var(–border2);
display:flex;align-items:flex-end;
padding-bottom:12px;padding-inline:20px;gap:10px;
z-index:50;position:relative;
}
.header-title{
font-family:var(–font-serif);
font-size:21px;font-weight:700;
letter-spacing:-.3px;flex:1;
color:var(–text);
}
.header-title em{color:var(–accent);font-style:italic}
.header-pill{
font-family:var(–font-mono);font-size:11px;
color:var(–text2);background:var(–bg3);
border:1px solid var(–border2);border-radius:20px;
padding:4px 11px;cursor:pointer;transition:all .2s;
}
.header-pill:active{transform:scale(.96)}

.content-area{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}

.tab-bar{
flex-shrink:0;
height:calc(var(–tab-h) + var(–safe-bot));
padding-bottom:var(–safe-bot);
background:var(–bg-card);
border-top:1.5px solid var(–border2);
display:flex;align-items:stretch;z-index:50;
}
.tab-item{
flex:1;display:flex;flex-direction:column;
align-items:center;justify-content:center;gap:3px;
cursor:pointer;padding-top:7px;
transition:all .2s;-webkit-tap-highlight-color:transparent;
}
.tab-item:active{transform:scale(.9)}
.tab-icon{font-size:19px;transition:transform .2s}
.tab-item.active .tab-icon{transform:scale(1.12)}
.tab-label{font-size:10px;font-weight:600;color:var(–text3);letter-spacing:.6px;text-transform:uppercase;font-family:var(–font-sans)}
.tab-item.active .tab-label{color:var(–accent)}

/* ══════════════════════════════════════
PAGES
══════════════════════════════════════ */
.page{display:none;animation:pgIn .22s ease;padding-bottom:24px}
.page.active{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}

/* ══════════════════════════════════════
COMMON LAYOUT PIECES
══════════════════════════════════════ */
.sec{padding:14px 16px 0}
.sec-title{
font-family:var(–font-serif);font-size:12px;font-weight:600;
color:var(–text3);letter-spacing:1.8px;text-transform:uppercase;
margin-bottom:10px;padding-left:2px;
}
.card{
background:var(–bg-card);
border:1px solid var(–border);
border-radius:var(–radius);
overflow:hidden;
}

/* ── Hero ── */
.hero{
margin:14px 16px 10px;
background:var(–text);
border-radius:18px;
padding:22px 20px 18px;
position:relative;overflow:hidden;
}
.hero::after{
content:’’;position:absolute;
top:-40px;right:-30px;
width:140px;height:140px;
border-radius:50%;
background:rgba(255,255,255,.04);
pointer-events:none;
}
.hero-eyebrow{
font-family:var(–font-mono);font-size:10px;
color:rgba(255,255,255,.5);letter-spacing:2px;
text-transform:uppercase;margin-bottom:6px;
}
.hero-net{
font-family:var(–font-serif);font-size:40px;font-weight:700;
letter-spacing:-1.5px;line-height:1;color:#fff;
transition:color .3s;
}
.hero-net.pos{color:#7ee8a8}
.hero-net.neg{color:#f09090}
.hero-row{display:flex;gap:20px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}
.hero-item{}
.hero-item-lbl{font-size:10px;color:rgba(255,255,255,.45);letter-spacing:.8px;text-transform:uppercase;margin-bottom:3px;font-family:var(–font-sans)}
.hero-item-val{font-family:var(–font-mono);font-size:13px;font-weight:500;color:#fff}
.hero-item-val.g{color:#7ee8a8}
.hero-item-val.r{color:#f09090}
.hero-item-val.b{color:#90c8f0}

/* ── Month scroller ── */
.month-scroll{display:flex;gap:7px;padding:4px 16px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.month-scroll::-webkit-scrollbar{display:none}
.mchip{
flex-shrink:0;padding:6px 13px;border-radius:18px;
font-size:12px;font-weight:500;white-space:nowrap;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);cursor:pointer;transition:all .16s;
font-family:var(–font-sans);
}
.mchip.on{background:var(–accent);border-color:var(–accent);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── Kakeibo summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 16px;margin-top:2px}
.kk-card{
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:13px 12px;
position:relative;overflow:hidden;
}
.kk-card::before{
content:’’;position:absolute;left:0;top:0;bottom:0;
width:3px;border-radius:0 2px 2px 0;
}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.culture::before{background:var(–culture)}
.kk-card.unexpected::before{background:var(–unexpected)}
.kk-lbl{font-size:10px;color:var(–text3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px;font-family:var(–font-sans)}
.kk-amt{font-family:var(–font-mono);font-size:17px;font-weight:500;color:var(–text)}
.kk-sub{font-size:10px;color:var(–text3);margin-top:2px;font-family:var(–font-sans)}

/* ── Transaction list ── */
.tx-wrap{position:relative;border-radius:var(–radius-sm);margin-bottom:6px;overflow:hidden}
.tx-del-bg{
position:absolute;right:0;top:0;bottom:0;width:80px;
background:rgba(176,58,46,.15);
display:flex;align-items:center;justify-content:center;
color:var(–negative);font-size:18px;
border-radius:0 var(–radius-sm) var(–radius-sm) 0;
}
.tx-item{
display:flex;align-items:center;gap:11px;
padding:11px 13px;
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);cursor:pointer;
position:relative;overflow:hidden;
transition:border-color .15s;will-change:transform;
}
.tx-item::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-item.needs::before{background:var(–needs)}
.tx-item.wants::before{background:var(–wants)}
.tx-item.culture::before{background:var(–culture)}
.tx-item.unexpected::before{background:var(–unexpected)}
.tx-item.income::before{background:var(–income)}
.tx-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.tx-item.needs .tx-ico{background:var(–needs-bg)}
.tx-item.wants .tx-ico{background:var(–wants-bg)}
.tx-item.culture .tx-ico{background:var(–culture-bg)}
.tx-item.unexpected .tx-ico{background:var(–unexpected-bg)}
.tx-item.income .tx-ico{background:var(–income-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–text)}
.tx-sub{font-size:11px;color:var(–text3);margin-top:1px}
.tx-amt{font-family:var(–font-mono);font-size:14px;font-weight:500;flex-shrink:0;color:var(–text)}
.tx-item.income .tx-amt{color:var(–income)}
.tx-date-lbl{
font-size:11px;color:var(–text3);letter-spacing:.7px;
padding:11px 4px 5px;font-family:var(–font-mono);
}

/* ── FAB ── */
.fab{
position:fixed;
bottom:calc(var(–tab-h) + var(–safe-bot) + 14px);
right:calc(50% - 215px + 14px);
width:54px;height:54px;border-radius:16px;
background:var(–accent);border:none;color:#fff;
font-size:22px;cursor:pointer;
box-shadow:0 6px 20px rgba(181,96,26,.35);
display:flex;align-items:center;justify-content:center;
transition:all .2s;z-index:100;
}
.fab:active{transform:scale(.91)}

/* ══════════════════════════════════════
BUDGET VS ACTUAL TABLE
══════════════════════════════════════ */
.bvsa-table{width:100%;border-collapse:collapse;font-size:11.5px;table-layout:fixed}
.bvsa-table th{
padding:7px 6px;color:var(–text3);font-weight:600;
font-family:var(–font-sans);font-size:9.5px;letter-spacing:.5px;
text-transform:uppercase;border-bottom:1.5px solid var(–border2);
text-align:right;background:var(–bg2);white-space:nowrap;overflow:hidden;
}
.bvsa-table th:first-child{text-align:left}
.bvsa-table th:nth-child(1){width:28%}
.bvsa-table th:nth-child(2){width:18%}
.bvsa-table th:nth-child(3){width:18%}
.bvsa-table th:nth-child(4){width:36%}
.bvsa-table td{
padding:8px 6px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11px;
text-align:right;vertical-align:middle;
}
.bvsa-table td:first-child{text-align:left}
.bvsa-table tr:last-child td{border-bottom:none}
.bvsa-cat-name{
font-family:var(–font-sans);font-size:12px;font-weight:500;
display:flex;align-items:center;gap:5px;white-space:nowrap;
}
.bvsa-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.bvsa-over{color:var(–over)}
.bvsa-under{color:var(–under)}
/* Dev cell: two lines - amount on top, % below */
.dev-cell{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dev-amt{font-size:11px;font-weight:600;font-family:var(–font-mono);white-space:nowrap}
.dev-pct{font-size:10px;font-family:var(–font-mono);opacity:.8;white-space:nowrap}
.dev-cell.over .dev-amt,.dev-cell.over .dev-pct{color:var(–over)}
.dev-cell.under .dev-amt,.dev-cell.under .dev-pct{color:var(–under)}
.dev-cell.zero .dev-amt,.dev-cell.zero .dev-pct{color:var(–text3)}
.bvsa-total-row td{
font-weight:700;border-top:1.5px solid var(–border2);
background:var(–bg2);font-family:var(–font-mono);font-size:11px;
border-bottom:none;
}

/* ── Budget edit ── */
.budget-edit-row{
display:flex;align-items:center;gap:10px;
padding:10px 0;border-bottom:1px solid var(–border);
}
.budget-edit-row:last-of-type{border-bottom:none}
.budget-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.budget-edit-label{flex:1;font-size:13px;font-weight:500;color:var(–text)}
.budget-input{
width:100px;background:var(–bg3);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:8px 10px;outline:none;text-align:right;
user-select:text;-webkit-user-select:text;
}
.budget-input:focus{border-color:var(–accent)}

/* ══════════════════════════════════════
LINE CHART — 6-MONTH TREND
══════════════════════════════════════ */
.line-chart-wrap{padding:4px 0 8px;overflow:hidden}
.line-chart-svg{width:100%;display:block}
.line-chart-legend{
display:flex;gap:14px;padding:4px 4px 0;flex-wrap:wrap;
}
.lc-legend-item{
display:flex;align-items:center;gap:5px;
font-size:11px;color:var(–text2);font-family:var(–font-sans);
}
.lc-legend-dot{width:10px;height:3px;border-radius:2px;flex-shrink:0}

/* ══════════════════════════════════════
NET POSITION + YTD TABLE
══════════════════════════════════════ */
.net-tbl{width:100%;border-collapse:collapse;font-size:12px}
.net-tbl th{
padding:7px 9px;color:var(–text3);font-size:10px;
font-weight:600;letter-spacing:.5px;text-transform:uppercase;
border-bottom:1.5px solid var(–border2);text-align:right;
font-family:var(–font-sans);background:var(–bg2);
}
.net-tbl th:first-child{text-align:left}
.net-tbl td{
padding:9px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11.5px;text-align:right;
}
.net-tbl td:first-child{text-align:left;font-family:var(–font-sans);font-size:12px;font-weight:500}
.net-tbl tr:last-child td{border-bottom:none}
.net-tbl .on-row td{font-weight:700;background:rgba(181,96,26,.05)}
.pos{color:var(–positive)}
.neg{color:var(–negative)}

/* ── Analytics bar ── */
.bar-row{display:flex;align-items:center;gap:9px;margin-bottom:7px}
.bar-lbl{font-size:11.5px;width:95px;flex-shrink:0;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar-track{flex:1;height:7px;background:var(–bg3);border-radius:4px;overflow:hidden}
.bar-fill{height:100%;border-radius:4px;transition:width .5s cubic-bezier(.34,1.56,.64,1)}
.bar-val{font-family:var(–font-mono);font-size:11px;color:var(–text2);width:60px;text-align:right;flex-shrink:0}

/* ── Donut ── */
.donut-wrap{flex-shrink:0;position:relative;width:90px;height:90px}
.donut-wrap svg{width:90px;height:90px}
.donut-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.donut-ctr-val{font-family:var(–font-mono);font-size:12px;font-weight:500;color:var(–text)}
.donut-section{display:flex;align-items:center;gap:14px;padding:10px 0}
.donut-legend{flex:1;display:flex;flex-direction:column;gap:5px}
.lg-row{display:flex;align-items:center;gap:7px;font-size:11.5px}
.lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.lg-lbl{flex:1;color:var(–text2)}
.lg-pct{font-family:var(–font-mono);font-size:11px;color:var(–text3)}

/* ══════════════════════════════════════
BOTTOM SHEET
══════════════════════════════════════ */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .28s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{
position:fixed;bottom:0;left:50%;
transform:translateX(-50%) translateY(100%);
width:100%;max-width:430px;
background:var(–bg-card);
border-radius:22px 22px 0 0;
border:1px solid var(–border2);border-bottom:none;
z-index:201;
transition:transform .32s cubic-bezier(.32,.72,0,1);
max-height:93vh;display:flex;flex-direction:column;
padding-bottom:var(–safe-bot);
}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sheet-handle{width:34px;height:4px;background:var(–bg4);border-radius:2px;margin:11px auto 0;flex-shrink:0}
.sheet-hdr{
padding:15px 18px 11px;display:flex;align-items:center;
justify-content:space-between;flex-shrink:0;
border-bottom:1px solid var(–border);
}
.sheet-ttl{font-family:var(–font-serif);font-size:17px;font-weight:700;color:var(–text)}
.sheet-x{
width:27px;height:27px;border-radius:50%;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);font-size:13px;cursor:pointer;
display:flex;align-items:center;justify-content:center;
transition:all .18s;
}
.sheet-x:active{transform:scale(.88)}
.sheet-body{flex:1;overflow-y:auto;padding:15px 18px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:15px}
.flbl{
font-size:10.5px;color:var(–text3);letter-spacing:1px;
text-transform:uppercase;margin-bottom:6px;display:block;
font-family:var(–font-mono);
}
.finput,.fselect{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-sans);font-size:15px;
padding:11px 13px;outline:none;
-webkit-appearance:none;appearance:none;
transition:border-color .2s;
user-select:text;-webkit-user-select:text;
}
.finput:focus,.fselect:focus{border-color:var(–accent)}
.finput::placeholder{color:var(–text3)}
.fselect{
cursor:pointer;
background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘11’ height=‘7’%3E%3Cpath d=‘M1 1l4.5 4.5L10 1’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);
background-repeat:no-repeat;background-position:right 12px center;
padding-right:32px;
}
.famt-wrap{
display:flex;align-items:center;
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);overflow:hidden;
transition:border-color .2s;
}
.famt-wrap:focus-within{border-color:var(–accent)}
.famt-cur{padding:11px 8px 11px 13px;font-family:var(–font-mono);font-size:14px;color:var(–text3);flex-shrink:0}
.famt-inp{
flex:1;background:none;border:none;color:var(–text);
font-family:var(–font-mono);font-size:19px;font-weight:500;
padding:9px 13px 9px 0;outline:none;
letter-spacing:-.5px;user-select:text;-webkit-user-select:text;
}
.famt-inp::placeholder{color:var(–text3);font-size:19px}

/* ── Type pills ── */
.type-pills{display:flex;gap:7px;flex-wrap:wrap}
.tpill{
padding:7px 13px;border-radius:18px;font-size:12.5px;font-weight:500;
border:1.5px solid;cursor:pointer;transition:all .16s;
display:flex;align-items:center;gap:4px;font-family:var(–font-sans);
}
.tpill:active{transform:scale(.94)}
.tpill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.tpill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.tpill[data-t=“culture”]{border-color:var(–culture);color:var(–culture)}
.tpill[data-t=“unexpected”]{border-color:var(–unexpected);color:var(–unexpected)}
.tpill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.tpill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.tpill.on[data-t=“culture”]{background:var(–culture);color:#fff}
.tpill.on[data-t=“unexpected”]{background:var(–unexpected);color:#fff}

/* ── Calendar ── */
.date-btn{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:11px 13px;cursor:pointer;text-align:left;
display:flex;align-items:center;gap:9px;transition:border-color .2s;
}
.date-btn:active{border-color:var(–accent)}
.cal-pop{
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius);padding:12px 10px;margin-top:7px;display:none;
width:100%;
}
.cal-pop.on{display:block}
.cal-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-nav{
width:30px;height:30px;border-radius:7px;background:var(–bg3);
border:1px solid var(–border);color:var(–text);font-size:15px;
cursor:pointer;display:flex;align-items:center;justify-content:center;
transition:all .13s;
}
.cal-nav:active{transform:scale(.88)}
.cal-my{font-family:var(–font-serif);font-size:15px;font-weight:700;color:var(–text)}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:32px;gap:2px}
.cal-dn{text-align:center;font-size:9px;color:var(–text3);letter-spacing:.3px;height:22px;display:flex;align-items:center;justify-content:center;font-family:var(–font-mono)}
.cal-d{
width:100%;height:32px;display:flex;align-items:center;justify-content:center;
font-size:12px;border-radius:6px;cursor:pointer;
transition:all .13s;color:var(–text);line-height:1;
}
.cal-d:not(.empty):hover{background:var(–bg3)}
.cal-d.today{color:var(–accent);font-weight:700}
.cal-d.sel{background:var(–accent);color:#fff;font-weight:700}
.cal-d.empty{pointer-events:none}
.cal-d:active:not(.empty){transform:scale(.88)}

/* ── Buttons ── */
.btn{
width:100%;padding:14px;border-radius:var(–radius-sm);
background:var(–accent);border:none;color:#fff;
font-family:var(–font-sans);font-size:15px;font-weight:600;
cursor:pointer;transition:all .18s;margin-top:4px;
}
.btn:active{transform:scale(.97);opacity:.92}
.btn.inc{background:var(–income);color:#fff}
.btn.danger{
background:rgba(176,58,46,.1);color:var(–negative);
border:1px solid rgba(176,58,46,.25);margin-top:9px;
}
.edit-banner{
background:rgba(181,96,26,.08);border:1px solid rgba(181,96,26,.2);
border-radius:var(–radius-sm);padding:8px 11px;margin-bottom:12px;
font-size:12px;color:var(–accent);display:flex;align-items:center;gap:7px;
}

/* ── Category manage ── */
.cm-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–border)}
.cm-row:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-name{font-size:13px;font-weight:500;color:var(–text)}
.cm-type{font-size:10.5px;color:var(–text3);margin-top:1px}
.cm-del{width:27px;height:27px;border-radius:7px;background:rgba(176,58,46,.1);border:none;color:var(–negative);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s}
.cm-del:active{transform:scale(.88)}
.add-row{display:flex;gap:7px;margin-top:13px;padding-top:13px;border-top:1px solid var(–border)}
.add-inp{flex:1;background:var(–bg2);border:1px solid var(–border2);border-radius:var(–radius-sm);color:var(–text);font-family:var(–font-sans);font-size:13.5px;padding:9px 11px;outline:none;user-select:text;-webkit-user-select:text}
.add-inp:focus{border-color:var(–accent)}
.add-btn{padding:9px 13px;background:var(–accent);border:none;border-radius:var(–radius-sm);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .18s}
.add-btn:active{transform:scale(.94)}
.add-btn.inc{background:var(–income)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:13px;padding:13px 15px;cursor:pointer;border-bottom:1px solid var(–border);transition:background .13s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.si-text{flex:1}
.si-title{font-size:13.5px;font-weight:500;color:var(–text)}
.si-sub{font-size:11.5px;color:var(–text3);margin-top:1px}
.si-arr{color:var(–text3);font-size:14px}

/* ── Toast ── */
.toast{
position:fixed;
top:calc(var(–header-h) + var(–safe-top) + 8px);
left:50%;transform:translateX(-50%) translateY(-18px);
background:var(–text);border:none;border-radius:18px;
padding:9px 18px;font-size:12.5px;font-weight:500;
z-index:400;opacity:0;transition:all .28s;
pointer-events:none;white-space:nowrap;max-width:88vw;
color:var(–text-inv);
}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–positive)}
.toast.err{background:var(–negative)}
.toast.inf{background:var(–gold)}

/* ── Confirm dialog ── */
.confirm{position:fixed;inset:0;z-index:500;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .22s}
.confirm.on{pointer-events:all;opacity:1}
.confirm-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.confirm-box{
position:relative;background:var(–bg-card);
border:1px solid var(–border2);border-radius:20px 20px 0 0;
width:100%;max-width:430px;
padding:22px 18px calc(18px + var(–safe-bot));
transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,0,1);
}
.confirm.on .confirm-box{transform:translateY(0)}
.confirm-title{font-family:var(–font-serif);font-size:16px;font-weight:700;color:var(–text);margin-bottom:6px}
.confirm-text{font-size:13px;color:var(–text2);line-height:1.5;margin-bottom:18px}
.confirm-acts{display:flex;gap:9px}
.cbn{flex:1;padding:13px;border-radius:var(–radius-sm);border:none;font-size:13.5px;font-weight:600;cursor:pointer;font-family:var(–font-sans);transition:all .18s}
.cbn:active{transform:scale(.96)}
.cbn-cancel{background:var(–bg3);color:var(–text2)}
.cbn-del{background:rgba(176,58,46,.1);color:var(–negative);border:1px solid rgba(176,58,46,.25)}

/* ── Import ── */
.import-toggle{display:flex;gap:7px;margin-bottom:13px}
.itbtn{flex:1;padding:9px;border-radius:var(–radius-sm);border:1.5px solid var(–border2);background:none;color:var(–text2);font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;font-family:var(–font-sans)}
.itbtn.on-exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itbtn.on-inc{border-color:var(–income);color:var(–income);background:var(–income-bg)}
.upload-zone{
border:2px dashed var(–border2);border-radius:var(–radius);
padding:26px 16px;text-align:center;cursor:pointer;
transition:all .18s;margin-bottom:13px;
}
.upload-zone:active,.upload-zone.hover{border-color:var(–accent);background:rgba(181,96,26,.04)}
.uz-ico{font-size:28px;margin-bottom:8px}
.uz-txt{font-size:13.5px;color:var(–text2);line-height:1.5}
.uz-sub{font-size:11px;color:var(–text3);margin-top:5px}
.col-map-row{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.cml{font-size:12px;color:var(–text2);width:85px;flex-shrink:0}
.csel{
flex:1;background:var(–bg2);border:1px solid var(–border2);
border-radius:8px;color:var(–text);font-size:12.5px;
padding:6px 9px;outline:none;-webkit-appearance:none;appearance:none;
user-select:text;-webkit-user-select:text;
}
.csel:focus{border-color:var(–accent)}
.prev-box{
background:var(–bg2);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:11px 13px;
margin-bottom:11px;display:none;
}
.prev-box.on{display:block}
.prev-title{font-size:11px;font-weight:600;margin-bottom:7px;color:var(–text2);letter-spacing:.5px;text-transform:uppercase;font-family:var(–font-sans)}
.prev-row{display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px solid var(–border);font-size:11.5px}
.prev-row:last-child{border-bottom:none}
.prev-dt{font-family:var(–font-mono);color:var(–text3);flex-shrink:0;width:75px;font-size:11px}
.prev-desc{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(–text)}
.prev-amt{font-family:var(–font-mono);font-weight:500;flex-shrink:0}
.prev-amt.exp-a{color:var(–wants)}
.prev-amt.inc-a{color:var(–income)}
.prev-stats{display:flex;gap:14px;margin-top:9px;padding-top:9px;border-top:1px solid var(–border)}
.pstat{flex:1;text-align:center}
.pstat-v{font-family:var(–font-mono);font-size:15px;font-weight:600;color:var(–text)}
.pstat-l{font-size:10px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}

/* Empty state */
.empty{text-align:center;padding:44px 18px;color:var(–text3)}
.empty-ico{font-size:36px;margin-bottom:10px}
.empty-txt{font-size:13.5px;line-height:1.5}

/* ── Analytics controls ── */
.analytics-ctrl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ac-toggle{display:flex;background:var(–bg3);border:1px solid var(–border);border-radius:8px;padding:2px;gap:2px}
.ac-btn{padding:6px 12px;border-radius:6px;border:none;background:none;color:var(–text2);font-size:12px;font-weight:500;cursor:pointer;font-family:var(–font-sans);transition:all .18s;white-space:nowrap}
.ac-btn.active{background:var(–bg-card);color:var(–text);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.ac-stat-card{background:var(–bg-card);border:1px solid var(–border);border-radius:var(–radius-sm);padding:10px 8px;text-align:center}
.ac-stat-lbl{font-size:9.5px;color:var(–text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px;font-family:var(–font-sans)}
.ac-stat-val{font-family:var(–font-mono);font-size:13px;font-weight:600;color:var(–text)}
.ac-stat-val.pos{color:var(–positive)}
.ac-stat-val.neg{color:var(–negative)}

/* ── Pie chart ── */
.pie-section{display:flex;align-items:center;gap:14px}
.pie-wrap{position:relative;flex-shrink:0;width:120px;height:120px}
.pie-ctr{
position:absolute;inset:0;display:flex;flex-direction:column;
align-items:center;justify-content:center;pointer-events:none;
text-align:center;padding:24px;
}
.pie-ctr-amt{font-family:var(–font-mono);font-size:11px;font-weight:600;color:var(–text);line-height:1.3}
.pie-ctr-lbl{font-size:9px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}
.pie-legend{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.pie-lg-row{display:flex;align-items:center;gap:6px;font-size:11px;min-width:0}
.pie-lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.pie-lg-name{flex:1;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
.pie-lg-pct{font-family:var(–font-mono);font-size:10.5px;color:var(–text3);flex-shrink:0}
.pie-lg-amt{font-family:var(–font-mono);font-size:10px;color:var(–text3);flex-shrink:0;margin-left:2px}

/* ── BVA bar+line chart ── */
.lc-legend-wrap{display:flex;gap:12px;padding:6px 2px 0;flex-wrap:wrap}
.lc-legend-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–text2);font-family:var(–font-sans)}
.lc-leg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.lc-leg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}
</style>

</head>
<body>
<div id="app">

  <!-- HEADER -->

  <div class="header">
    <div class="header-title">家計簿 <em>Kakeibo</em></div>
    <div class="header-pill" id="hdrPill" onclick="goToday()">●</div>
  </div>

  <!-- CONTENT -->

  <div class="content-area" id="contentArea">

```
<!-- ══ PAGE: JOURNAL ══ -->
<div class="page active" id="pg-journal">
  <!-- Hero net position -->
  <div class="hero" id="heroCard">
    <div class="hero-eyebrow">Net Position · <span id="heroLbl">—</span></div>
    <div class="hero-net" id="heroNet">S$ 0.00</div>
    <div class="hero-row">
      <div class="hero-item"><div class="hero-item-lbl">Income</div><div class="hero-item-val g" id="heroInc">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Expenses</div><div class="hero-item-val r" id="heroExp">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Net</div><div class="hero-item-val b" id="heroYTD">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Exp</div><div class="hero-item-val r" id="heroYTDExp">0.00</div></div>
    </div>
  </div>

  <div class="month-scroll" id="mScroll"></div>

  <!-- Kakeibo cards -->
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Kakeibo Breakdown</div>
    <div class="kk-grid">
      <div class="kk-card needs"><div class="kk-lbl">🏠 Needs</div><div class="kk-amt" id="kkNeeds">0.00</div><div class="kk-sub" id="kkNeedsCt">0 items</div></div>
      <div class="kk-card wants"><div class="kk-lbl">✨ Wants</div><div class="kk-amt" id="kkWants">0.00</div><div class="kk-sub" id="kkWantsCt">0 items</div></div>
      <div class="kk-card culture"><div class="kk-lbl">📚 Culture</div><div class="kk-amt" id="kkCulture">0.00</div><div class="kk-sub" id="kkCultureCt">0 items</div></div>
      <div class="kk-card unexpected"><div class="kk-lbl">⚡ Unexpected</div><div class="kk-amt" id="kkUnexp">0.00</div><div class="kk-sub" id="kkUnexpCt">0 items</div></div>
    </div>
  </div>

  <!-- Transactions -->
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Transactions <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px;letter-spacing:.3px">Tap=edit · Swipe=delete</span></div>
    <div style="padding:0 0" id="txList"></div>
  </div>
</div>

<!-- ══ PAGE: BUDGET ══ -->
<div class="page" id="pg-budget">
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Budget vs Actual</div>
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <div class="mchip on" id="bvMonthChip" onclick="openBudgetMonthPicker()">— Month —</div>
      <div class="mchip" onclick="openSheet('budgetEditSheet')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants)">✏️ Set Budget</div>
    </div>
    <div class="card">
      <table class="bvsa-table" id="bvsaTable">
        <thead><tr>
          <th>Category</th>
          <th>Budget</th>
          <th>Actual</th>
          <th>Deviation</th>
        </tr></thead>
        <tbody id="bvsaTbody"></tbody>
      </table>
    </div>
  </div>

  <!-- Bar+Line Budget vs Actual Chart -->
  <div class="sec" style="padding-top:16px;padding-bottom:76px">
    <div class="sec-title">Budget vs Actual — Monthly</div>
    <div class="card" style="padding:14px 12px 10px">
      <div id="bvaChartWrap">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="lc-legend-wrap" id="bvaLegend"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: ANALYTICS ══ -->
<div class="page" id="pg-analytics">
  <!-- Range selector -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Select Period</div>
    <div class="analytics-ctrl">
      <div class="ac-toggle">
        <button class="ac-btn active" id="acMonthly" onclick="setAcMode('monthly')">Monthly</button>
        <button class="ac-btn" id="acAccum" onclick="setAcMode('accum')">Accumulated</button>
      </div>
      <select class="fselect" id="acFromSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px"></select>
      <select class="fselect" id="acToSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px;display:none"></select>
    </div>
  </div>

  <!-- Summary row -->
  <div class="sec" style="padding-top:10px">
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
      <div class="ac-stat-card"><div class="ac-stat-lbl">Income</div><div class="ac-stat-val pos" id="acInc">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Expenses</div><div class="ac-stat-val neg" id="acExp">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Net</div><div class="ac-stat-val" id="acNet">0.00</div></div>
    </div>
  </div>

  <!-- Expense pie -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Expense Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="expPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="expPieSvg"></svg>
          <div class="pie-ctr" id="expPieCtr"></div>
        </div>
        <div class="pie-legend" id="expPieLgnd"></div>
      </div>
    </div>
  </div>

  <!-- Income pie -->
  <div class="sec" style="padding-top:14px;padding-bottom:76px">
    <div class="sec-title">Income Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="incPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="incPieSvg"></svg>
          <div class="pie-ctr" id="incPieCtr"></div>
        </div>
        <div class="pie-legend" id="incPieLgnd"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: INCOME ══ -->
<div class="page" id="pg-income">
  <div class="hero" style="background:linear-gradient(135deg,#1a3328 0%,#1e3d2f 100%);border-color:rgba(46,125,85,.25)">
    <div class="hero-eyebrow" style="color:rgba(126,232,168,.5)">Total Income · <span id="incLbl">—</span></div>
    <div class="hero-net pos" id="heroIncTotal">S$ 0.00</div>
    <div class="hero-row" style="border-color:rgba(126,232,168,.12)">
      <div class="hero-item"><div class="hero-item-lbl">Active</div><div class="hero-item-val g" id="heroActive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Passive</div><div class="hero-item-val b" id="heroPassive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Total</div><div class="hero-item-val g" id="heroIncYTD">0.00</div></div>
    </div>
  </div>
  <div class="month-scroll" id="incMScroll"></div>
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Income by Category</div>
    <div class="card" style="padding:13px 12px"><div id="incBars"></div></div>
  </div>
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Income Entries <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px">Tap=edit · Swipe=delete</span></div>
    <div id="incTxList"></div>
  </div>
</div>

<!-- ══ PAGE: SETTINGS ══ -->
<div class="page" id="pg-settings">
  <div class="sec"><div class="sec-title" style="padding-top:8px">Manage</div></div>
  <div class="card" style="margin:0 16px">
    <div class="si" onclick="openSheet('catSheet')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-text"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('incCatSheet')"><div class="si-ico" style="background:var(--income-bg)">💼</div><div class="si-text"><div class="si-title">Income Categories</div><div class="si-sub">Active vs passive</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('budgetEditSheet')"><div class="si-ico" style="background:var(--unexpected-bg)">🎯</div><div class="si-text"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set Kakeibo category budgets</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('importSheet')"><div class="si-ico" style="background:var(--culture-bg)">📂</div><div class="si-text"><div class="si-title">Import Statement</div><div class="si-sub">Upload CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="pullDividends()"><div class="si-ico" style="background:var(--passive-bg)">📈</div><div class="si-text"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker dividend data</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-text"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON backup</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="importBackupPrompt()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-text"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
  </div>
  <div class="sec" style="margin-top:18px">
    <div class="sec-title">Kakeibo Philosophy</div>
    <div class="card" style="margin:0;padding:13px 14px">
      <div style="display:flex;flex-direction:column;gap:9px;font-size:13px">
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--culture);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, growth</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--unexpected);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical</div></div>
      </div>
    </div>
  </div>
  <div style="text-align:center;padding:20px;font-family:var(--font-serif);font-style:italic;font-size:12px;color:var(--text3)">家計簿 · Your personal money journal</div>
</div>
```

  </div><!-- /content-area -->

  <!-- TAB BAR -->

  <div class="tab-bar">
    <div class="tab-item active" id="tab-journal" onclick="goTab('journal')"><div class="tab-icon">📔</div><div class="tab-label">Journal</div></div>
    <div class="tab-item" id="tab-budget" onclick="goTab('budget')"><div class="tab-icon">🎯</div><div class="tab-label">Budget</div></div>
    <div class="tab-item" id="tab-analytics" onclick="goTab('analytics')"><div class="tab-icon">📊</div><div class="tab-label">Analytics</div></div>
    <div class="tab-item" id="tab-income" onclick="goTab('income')"><div class="tab-icon">💰</div><div class="tab-label">Income</div></div>
    <div class="tab-item" id="tab-settings" onclick="goTab('settings')"><div class="tab-icon">⚙️</div><div class="tab-label">More</div></div>
  </div>
</div>

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<!-- TOAST -->

<div class="toast" id="toast"></div>
<!-- OVERLAY -->
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM DIALOG -->

<div class="confirm" id="confirmDlg">
  <div class="confirm-bg" onclick="closeConfirm()"></div>
  <div class="confirm-box">
    <div class="confirm-title" id="cfTitle">Delete entry?</div>
    <div class="confirm-text" id="cfText">This action cannot be undone.</div>
    <div class="confirm-acts">
      <button class="cbn cbn-cancel" onclick="closeConfirm()">Cancel</button>
      <button class="cbn cbn-del" id="cfOkBtn">Delete</button>
    </div>
  </div>
</div>

<!-- ── ADD/EDIT EXPENSE SHEET ── -->

<div class="sheet" id="expSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="expSheetTtl">Add Expense</div>
    <button class="sheet-x" onclick="closeSheet('expSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="expBanner" style="display:none">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDateTxt">Today</span></button>
      <div class="cal-pop" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur">S$</div><input class="famt-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="expCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="type-pills" id="expPills">
        <div class="tpill" data-t="needs" onclick="pickType(this,'needs')">🏠 Needs</div>
        <div class="tpill" data-t="wants" onclick="pickType(this,'wants')">✨ Wants</div>
        <div class="tpill" data-t="culture" onclick="pickType(this,'culture')">📚 Culture</div>
        <div class="tpill" data-t="unexpected" onclick="pickType(this,'unexpected')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="expNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn" id="expSaveBtn" onclick="saveExp()">Save Expense</button>
    <button class="btn danger" id="expDelBtn" style="display:none" onclick="delExp()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── ADD/EDIT INCOME SHEET ── -->

<div class="sheet" id="incSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="incSheetTtl" style="color:var(--income)">Add Income</div>
    <button class="sheet-x" onclick="closeSheet('incSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="incBanner" style="display:none;border-color:rgba(46,125,85,.25);background:var(--income-bg);color:var(--income)">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDateTxt">Today</span></button>
      <div class="cal-pop" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur" style="color:var(--income)">S$</div><input class="famt-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--income)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="incCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Income Type</label>
      <select class="fselect" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="incNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn inc" id="incSaveBtn" onclick="saveInc()">Save Income</button>
    <button class="btn danger" id="incDelBtn" style="display:none" onclick="delInc()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── BUDGET EDIT SHEET ── -->

<div class="sheet" id="budgetEditSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl">🎯 Set Budget</div>
    <button class="sheet-x" onclick="closeSheet('budgetEditSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="fg">
      <label class="flbl">Month</label>
      <select class="fselect" id="budgetMonthSel"></select>
    </div>
    <p style="font-size:12.5px;color:var(--text2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category for the selected month.</p>
    <div id="budgetEditBody"></div>
    <button class="btn" style="margin-top:14px" onclick="saveBudgets()">Save Budget</button>
  </div>
</div>

<!-- ── EXPENSE CATEGORIES SHEET ── -->

<div class="sheet" id="catSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Expense Categories</div><button class="sheet-x" onclick="closeSheet('catSheet')">✕</button></div>
  <div class="sheet-body" id="catBody"></div>
</div>

<!-- ── INCOME CATEGORIES SHEET ── -->

<div class="sheet" id="incCatSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--income)">Income Categories</div><button class="sheet-x" onclick="closeSheet('incCatSheet')">✕</button></div>
  <div class="sheet-body" id="incCatBody"></div>
</div>

<!-- ── IMPORT SHEET ── -->

<div class="sheet" id="importSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Import Statement</div><button class="sheet-x" onclick="closeSheet('importSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Upload a CSV or Excel (.xlsx) bank statement. Map columns, then import.</p>
    <div class="import-toggle">
      <button class="itbtn on-exp" id="itExp" onclick="setImpType('expense')">💸 Expenses</button>
      <button class="itbtn" id="itInc" onclick="setImpType('income')">💰 Income</button>
    </div>
    <div class="upload-zone" id="upZone" onclick="document.getElementById('stmtFile').click()"
         ondragover="event.preventDefault();this.classList.add('hover')"
         ondragleave="this.classList.remove('hover')"
         ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div>
      <div class="uz-txt">Tap to choose file<br><span style="color:var(--text3)">or drag & drop</span></div>
      <div class="uz-sub">CSV · Excel (.xlsx) · DBS · OCBC · UOB</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="sec-title" style="padding:0 0 9px">Map Columns</div>
      <div class="col-map-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="col-map-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="col-map-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="col-map-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto)</option></select></div>
      <div class="prev-box" id="prevBox">
        <div class="prev-title">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="prev-stats">
          <div class="pstat"><div class="pstat-v" id="statR">—</div><div class="pstat-l">Rows</div></div>
          <div class="pstat"><div class="pstat-v" id="statT">—</div><div class="pstat-l">Total S$</div></div>
          <div class="pstat"><div class="pstat-v" id="statD">—</div><div class="pstat-l">Skipped</div></div>
        </div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fselect" id="impDefCat"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- ── DIVIDEND PULL SHEET ── -->

<div class="sheet" id="divSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--passive)">📈 Pull Dividends</div><button class="sheet-x" onclick="closeSheet('divSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Paste dividend data from InvestTracker below. Expected format: one row per line with <strong>Date, Ticker, Amount</strong> (comma or tab separated). Or upload the exported CSV from your InvestTracker dividend page.</p>
    <div class="fg"><label class="flbl">Paste Dividend Data</label>
      <textarea class="finput" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00&#10;…"></textarea>
    </div>
    <div style="text-align:center;margin:6px 0;color:var(--text3);font-size:12px">— or —</div>
    <div class="upload-zone" onclick="document.getElementById('divFile').click()" style="padding:16px">
      <div class="uz-txt">Upload InvestTracker CSV export</div>
    </div>
    <div class="fg" style="margin-top:12px"><label class="flbl">Default Income Category</label>
      <select class="fselect" id="divCatSel"></select>
    </div>
    <button class="btn" onclick="importDividends()">Import Dividends</button>
  </div>
</div>

<!-- Hidden file inputs -->

<input type="file" id="stmtFile" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divFile"  accept=".csv,.txt"       style="display:none" onchange="handleDivFile(event)"/>
<input type="file" id="backupIn" accept=".json"            style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   DATA STORE
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EXP_CATS = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'culture'},
  {id:'c11',name:'Self-Care',type:'culture'},{id:'c12',name:'Gym / Wellness',type:'culture'},
  {id:'c13',name:'Medical',type:'unexpected'},{id:'c14',name:'Repairs',type:'unexpected'},
  {id:'c15',name:'Tax',type:'unexpected'},
];
const DEF_INC_CATS = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BUDGETS = {needs:2000, wants:800, culture:300, unexpected:500};

function loadDB(){
  try{const r=localStorage.getItem(SKEY);if(r)return JSON.parse(r);}catch(e){}
  return {transactions:[],income:[],expCats:DEF_EXP_CATS,incCats:DEF_INC_CATS,budgets:{...DEF_BUDGETS}};
}
function saveDB(){localStorage.setItem(SKEY,JSON.stringify(DB));}
let DB = loadDB();
if(!DB.budgets) DB.budgets={...DEF_BUDGETS};
if(!DB.budgetsByMonth) DB.budgetsByMonth={};

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calState={};
let expKType='', editExpId=null, editIncId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const S2=n=>n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fmtS=n=>'S$ '+S2(Math.abs(n));
const mk=d=>d.slice(0,7);
const mlbl=k=>{const[y,m]=k.split('-');return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'});};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const getEC=id=>DB.expCats.find(c=>c.id===id)||null;
const getIC=id=>DB.incCats.find(c=>c.id===id)||null;
const KK_ICO={needs:'🏠',wants:'✨',culture:'📚',unexpected:'⚡'};
const KK_CLR={needs:'var(--needs)',wants:'var(--wants)',culture:'var(--culture)',unexpected:'var(--unexpected)'};

function months(){
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  if(!s.size){const n=new Date();s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);}
  return[...s].sort().reverse();
}
function ensureMo(){
  const ms=months();
  if(!selMonth||!ms.includes(selMonth)){
    const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function dstr(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseDS(s){const[y,m,d]=s.split('-');return new Date(+y,+m-1,+d);}
function fmtDD(d){return d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* YTD helpers */
function ytdMonths(){
  const n=new Date(); const yr=n.getFullYear().toString();
  return months().filter(m=>m.startsWith(yr));
}
function ytdExp(){return DB.transactions.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0);}
function ytdInc(){return DB.income.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0);}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t){
  activeTab=t;
  document.querySelectorAll('.tab-item').forEach(el=>el.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('pg-'+t).classList.add('active');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--income)';fab.style.boxShadow='0 6px 20px rgba(46,125,85,.3)';}
    else{fab.style.background='var(--accent)';fab.style.boxShadow='0 6px 20px rgba(181,96,26,.35)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIncId=null;openSheet('incSheet');}
  else{editExpId=null;openSheet('expSheet');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureMo();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'—';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics'){buildAcSelectors();renderAnalytics();}
  if(activeTab==='income')    renderIncomePg();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=months(); ensureMo();
  ['mScroll','incMScroll'].forEach(id=>{
    const el=document.getElementById(id); el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureMo();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;

  document.getElementById('heroLbl').textContent=mlbl(selMonth);
  document.getElementById('incLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('heroNet');
  hn.textContent=(net<0?'−':'')+fmtS(net);
  hn.className='hero-net '+(net>=0?'pos':'neg');
  document.getElementById('heroInc').textContent=S2(totI);
  document.getElementById('heroExp').textContent=S2(totE);
  document.getElementById('heroYTD').textContent=S2(ytdInc()-ytdExp());
  document.getElementById('heroYTDExp').textContent=S2(ytdExp());

  // Kakeibo cards
  ['needs','wants','culture','unexpected'].forEach(t=>{
    const its=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;});
    const k=t.charAt(0).toUpperCase()+t.slice(1);
    document.getElementById('kk'+k).textContent=S2(its.reduce((s,i)=>s+i.amount,0));
    document.getElementById('kk'+k+'Ct').textContent=its.length+' item'+(its.length!==1?'s':'');
  });

  renderTxList('txList',txns,false);
}

/* ── Transaction list ── */
function renderTxList(cid, txns, isInc){
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    g.innerHTML=`<div class="tx-date-lbl">${d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'long'})}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml;
      if(isInc){
        const cat=getIC(tx.catId);type='income';ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active':'Passive');
        amtHtml=`<span style="color:var(--income)">+${S2(tx.amount)}</span>`;
      }else{
        const cat=getEC(tx.catId);type=cat?cat.type:'needs';
        ico=KK_ICO[type]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(type.charAt(0).toUpperCase()+type.slice(1));
        amtHtml=`−${S2(tx.amount)}`;
      }
      const did=isInc?`inc-${tx.id}`:`exp-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-item ${type}" id="${did}"
             ontouchstart="swS(event,'${did}')"
             ontouchmove="swM(event,'${did}')"
             ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-amt">${amtHtml}</div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureMo();
  document.getElementById('bvMonthChip').textContent=mlbl(selMonth);
  document.getElementById('bvMonthChip').className='mchip on';
  renderBvsaTable();
  renderBvaChart();
}

function openBudgetMonthPicker(){
  const ms=months(); const idx=ms.indexOf(selMonth);
  const next=ms[(idx+1)%ms.length];
  selMonth=next; renderAll();
}

function renderBvsaTable(){
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexC2={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  let totalBgt=0,totalAct=0;
  const tbody=document.getElementById('bvsaTbody');
  tbody.innerHTML='';

  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgtMonth[type])||0;
    const dev=act-bv;
    const pct=bv>0?(dev/bv*100):null;
    totalBgt+=bv; totalAct+=act;
    const cls=dev>0?'over':dev<0?'under':'zero';
    const devSign=dev>0?'+':'';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="bvsa-cat-name"><div class="bvsa-dot" style="background:${hexC2[type]}"></div>${labels[type]}</div></td>
      <td style="font-size:11px">${bv>0?S2(bv):'—'}</td>
      <td style="font-size:11px;color:${act>bv&&bv>0?'var(--over)':'inherit'}">${S2(act)}</td>
      <td><div class="dev-cell ${cls}">
        <span class="dev-amt">${bv>0?devSign+S2(Math.abs(dev)):'—'}</span>
        <span class="dev-pct">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });

  const totalDev=totalAct-totalBgt;
  const totalPct=totalBgt>0?(totalDev/totalBgt*100):null;
  const cls=totalDev>0?'over':totalDev<0?'under':'zero';
  const tr=document.createElement('tr');
  tr.className='bvsa-total-row';
  tr.innerHTML=`
    <td>Total</td>
    <td>${totalBgt>0?S2(totalBgt):'—'}</td>
    <td style="color:${totalDev>0?'var(--over)':'inherit'}">${S2(totalAct)}</td>
    <td><div class="dev-cell ${cls}">
      <span class="dev-amt">${totalBgt>0?(totalDev>=0?'+':'−')+S2(Math.abs(totalDev)):'—'}</span>
      <span class="dev-pct">${totalPct!==null?(totalPct>=0?'+':'')+totalPct.toFixed(2)+'%':'—'}</span>
    </div></td>`;
  tbody.appendChild(tr);
}

/* ── Budget vs Actual bar+line chart ── */
function renderBvaChart(){
  const svg=document.getElementById('bvaSvg');
  const lgnd=document.getElementById('bvaLegend');
  if(!svg||!lgnd)return;

  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'Needs',wants:'Wants',culture:'Culture',unexpected:'Unexpected'};
  const clrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});

  const actuals=types.map(t=>txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;}).reduce((s,tx)=>s+tx.amount,0));
  const budgets=types.map(t=>parseFloat(bgtMonth[t])||0);
  const maxV=Math.max(...actuals,...budgets,1);

  // Chart dimensions
  const W=320,H=160;
  const PAD={t:10,r:12,b:32,l:44};
  const iW=W-PAD.l-PAD.r, iH=H-PAD.t-PAD.b;
  const grpW=iW/types.length;
  const barW=grpW*0.55;

  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('height',H);

  let s='';
  // Y grid + labels
  [0,0.25,0.5,0.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.14)" stroke-width=".7"/>`;
    const lv=maxV*p;
    const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${parseFloat(yv)+3.5}" text-anchor="end" font-size="8" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  // X axis
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".8"/>`;

  types.forEach((t,i)=>{
    const bx=PAD.l+i*grpW+grpW/2;
    const act=actuals[i], bv=budgets[i];
    const actH=Math.max((act/maxV)*iH,act>0?2:0);
    const barX=bx-barW/2;
    const barY=PAD.t+iH-actH;
    // Bar (actual)
    s+=`<rect x="${barX.toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${actH.toFixed(1)}" rx="3" fill="${clrs[t]}" opacity=".85"/>`;
    // Actual value label on bar (if fits)
    if(actH>14) s+=`<text x="${bx.toFixed(1)}" y="${(barY+actH-4).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(barY-2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${clrs[t]}" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    // Budget line marker
    if(bv>0){
      const lineY=(PAD.t+iH-Math.max((bv/maxV)*iH,0)).toFixed(1);
      const x1=(bx-grpW*.42).toFixed(1), x2=(bx+grpW*.42).toFixed(1);
      s+=`<line x1="${x1}" y1="${lineY}" x2="${x2}" y2="${lineY}" stroke="${clrs[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${lineY}" r="2.5" fill="${clrs[t]}" opacity=".7"/>`;
    }
    // Category label
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t].slice(0,5)}</text>`;
  });

  svg.innerHTML=s;

  // Legend
  lgnd.innerHTML=`
    <div class="lc-legend-item"><div class="lc-leg-bar" style="background:var(--accent);opacity:.85"></div>Actual</div>
    <div class="lc-legend-item"><div class="lc-leg-line" style="color:var(--text3)"></div>Budget</div>
    ${types.map(t=>`<div class="lc-legend-item"><div class="lc-leg-bar" style="background:${clrs[t]};opacity:.8"></div>${labels[t]}</div>`).join('')}
  `;
}

/* Budget edit sheet — per-month */
function openBudgetEditSheet(){
  // Populate month selector
  const msel=document.getElementById('budgetMonthSel');
  const ms=months(); ensureMo();
  // Also add future months (next 3)
  const allMs=[...ms];
  const last=allMs[0]; // most recent
  const [ly,lm]=last.split('-').map(Number);
  for(let i=1;i<=3;i++){
    const nm=lm+i>12?lm+i-12:lm+i;
    const ny=lm+i>12?ly+1:ly;
    const mk2=`${ny}-${String(nm).padStart(2,'0')}`;
    if(!allMs.includes(mk2)) allMs.unshift(mk2);
  }
  msel.innerHTML=allMs.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}

function renderBudgetEditBody(monthKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[monthKey]||DB.budgets||{};
  const body=document.getElementById('budgetEditBody');
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexClrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
  body.innerHTML=types.map(t=>`
    <div class="budget-edit-row">
      <div class="budget-dot" style="background:${hexClrs[t]}"></div>
      <div class="budget-edit-label">${labels[t]}</div>
      <input class="budget-input" id="bi_${t}" type="number" inputmode="decimal" value="${existing[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}

function saveBudgets(){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const msel=document.getElementById('budgetMonthSel');
  const mKey=msel?msel.value:selMonth;
  const obj={};
  ['needs','wants','culture','unexpected'].forEach(t=>{
    obj[t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgetsByMonth[mKey]=obj;
  // Also update global fallback
  DB.budgets=obj;
  saveDB();closeSheet('budgetEditSheet');renderBudget();showToast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
let acMode='monthly'; // 'monthly' or 'accum'

function setAcMode(mode){
  acMode=mode;
  document.getElementById('acMonthly').classList.toggle('active',mode==='monthly');
  document.getElementById('acAccum').classList.toggle('active',mode==='accum');
  const toSel=document.getElementById('acToSel');
  toSel.style.display=mode==='accum'?'':'none';
  renderAnalytics();
}

function buildAcSelectors(){
  const ms=months();
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const curFrom=fromSel.value||selMonth||ms[0];
  const curTo=toSel.value||ms[0];
  fromSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curFrom?' selected':''}>${mlbl(m)}</option>`).join('');
  toSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curTo?' selected':''}>${mlbl(m)}</option>`).join('');
  fromSel.onchange=renderAnalytics;
  toSel.onchange=renderAnalytics;
}

function getAcTxns(){
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const fromM=fromSel?fromSel.value:selMonth;
  if(acMode==='monthly'){
    return {
      txns:DB.transactions.filter(t=>mk(t.date)===fromM),
      incs:DB.income.filter(t=>mk(t.date)===fromM),
      label:mlbl(fromM)
    };
  } else {
    const toM=toSel?toSel.value:fromM;
    const [f0,t0]=[fromM,toM].sort();
    const inRange=m=>m>=f0&&m<=t0;
    return {
      txns:DB.transactions.filter(t=>inRange(mk(t.date))),
      incs:DB.income.filter(t=>inRange(mk(t.date))),
      label:`${mlbl(f0)} → ${mlbl(t0)}`
    };
  }
}

function renderAnalytics(){
  buildAcSelectors();
  const {txns,incs,label}=getAcTxns();
  const totalExp=txns.reduce((s,t)=>s+t.amount,0);
  const totalInc=incs.reduce((s,i)=>s+i.amount,0);
  const net=totalInc-totalExp;
  document.getElementById('acInc').textContent=S2(totalInc);
  document.getElementById('acExp').textContent=S2(totalExp);
  const netEl=document.getElementById('acNet');
  netEl.textContent=(net<0?'−':'')+S2(Math.abs(net));
  netEl.className='ac-stat-val '+(net>=0?'pos':'neg');

  renderPieChart('expPieSvg','expPieLgnd','expPieCtr', buildExpPieData(txns), 'S$ '+S2(totalExp), 'Expenses');
  renderPieChart('incPieSvg','incPieLgnd','incPieCtr', buildIncPieData(incs), 'S$ '+S2(totalInc), 'Income');
}

function buildExpPieData(txns){
  const kk={needs:{v:0,lbl:'🏠 Needs',clr:'#4a7c6f'},wants:{v:0,lbl:'✨ Wants',clr:'#b5601a'},culture:{v:0,lbl:'📚 Culture',clr:'#7055a0'},unexpected:{v:0,lbl:'⚡ Unexpected',clr:'#a07820'}};
  txns.forEach(t=>{const c=getEC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  return Object.entries(kk).filter(([,d])=>d.v>0).map(([k,d])=>({name:d.lbl,value:d.v,color:d.clr}));
}

function buildIncPieData(incs){
  // Group by income category
  const cats={};
  const CAT_CLRS=['#2e7d55','#1e6a8a','#5e8a2e','#6e4a8a','#8a6e2e','#2e5a7d'];
  incs.forEach(i=>{
    const c=getIC(i.catId);const n=c?c.name:'Other';
    if(!cats[n])cats[n]=0; cats[n]+=i.amount;
  });
  return Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:CAT_CLRS[i%CAT_CLRS.length]}));
}

function renderPieChart(svgId, lgndId, ctrId, data, centerAmt, centerLbl){
  const svg=document.getElementById(svgId);
  const lgnd=document.getElementById(lgndId);
  const ctr=document.getElementById(ctrId);
  if(!svg||!lgnd||!ctr)return;
  svg.innerHTML='';lgnd.innerHTML='';

  ctr.innerHTML=`<div class="pie-ctr-amt">${centerAmt}</div><div class="pie-ctr-lbl">${centerLbl}</div>`;

  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    // Empty circle
    svg.innerHTML='<circle cx="60" cy="60" r="48" fill="none" stroke="rgba(139,118,90,.18)" stroke-width="12"/>';
    lgnd.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';
    return;
  }

  // SVG pie (viewBox 0 0 120 120, cx=cy=60, r=48, stroke-width=16)
  const cx=60,cy=60,r=48,sw=16;
  const circ=2*Math.PI*r;
  let offset=0;
  data.forEach(d=>{
    const pct=d.value/total;
    const dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);
    c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-offset*circ).toFixed(3));
    svg.appendChild(c);
    offset+=pct;
  });
  // White hole
  const hole=document.createElementNS('http://www.w3.org/2000/svg','circle');
  hole.setAttribute('cx',cx);hole.setAttribute('cy',cy);hole.setAttribute('r',r-sw/2-4);hole.setAttribute('fill','var(--bg-card)');
  svg.appendChild(hole);

  // Legend
  lgnd.innerHTML=data.map(d=>{
    const pct=(d.value/total*100).toFixed(1);
    return`<div class="pie-lg-row">
      <div class="pie-lg-dot" style="background:${d.color}"></div>
      <div class="pie-lg-name">${esc(d.name)}</div>
      <div class="pie-lg-pct">${pct}%</div>
      <div class="pie-lg-amt">${S2(d.value)}</div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncomePg(){
  ensureMo();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('heroIncTotal').textContent=fmtS(tot);
  document.getElementById('heroActive').textContent=S2(act);
  document.getElementById('heroPassive').textContent=S2(pas);
  document.getElementById('heroIncYTD').textContent=S2(ytdInc());
  const cats={};
  items.forEach(i=>{const c=getIC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars');
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="bar-row"><div class="bar-lbl">${esc(n)}</div><div class="bar-track"><div class="bar-fill" style="width:${(v/max*100).toFixed(1)}%;background:var(--income)"></div></div><div class="bar-val">${S2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calState[id]={year:date.getFullYear(),month:date.getMonth(),sel:date,cb};renderCal(id);}
function renderCal(id){
  const s=calState[id];if(!s)return;
  const el=document.getElementById(id);
  const {year,month,sel}=s;
  const fd=new Date(year,month,1).getDay();
  const dim=new Date(year,month+1,0).getDate();
  const today=new Date();
  const ml=new Date(year,month).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-hdr"><button class="cal-nav" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nav" onclick="calNv('${id}',1)">›</button></div><div class="cal-grid">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d empty"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===year&&today.getMonth()===month&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===year&&sel.getMonth()===month&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' today':''}${iS?' sel':''}" onclick="calPk('${id}',${year},${month},${d})">${d}</div>`;
  }
  h+='</div>';el.innerHTML=h;
}
function calNv(id,d){const s=calState[id];s.month+=d;if(s.month<0){s.month=11;s.year--;}if(s.month>11){s.month=0;s.year++;}renderCal(id);}
function calPk(id,y,m,d){const s=calState[id];s.sel=new Date(y,m,d);s.cb(s.sel);renderCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSheet')        prepExp();
  if(id==='incSheet')        prepInc();
  if(id==='catSheet')        renderCatSheet();
  if(id==='incCatSheet')     renderIncCatSheet();
  if(id==='budgetEditSheet') openBudgetEditSheet();
  if(id==='divSheet')        prepDivSheet();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  const any=document.querySelectorAll('.sheet.on').length>0;
  if(!any) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense form ── */
function prepExp(){
  const isEdit=editExpId!==null;
  document.getElementById('expSheetTtl').textContent=isEdit?'Edit Expense':'Add Expense';
  document.getElementById('expSaveBtn').textContent=isEdit?'Update Expense':'Save Expense';
  document.getElementById('expBanner').style.display=isEdit?'':'none';
  document.getElementById('expDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KK_ICO[c.type]} ${c.name}</option>`;});
  sel.onchange=()=>{const c=getEC(sel.value);if(c)autoType(c.type);};
  if(isEdit){
    const tx=DB.transactions.find(t=>t.id===editExpId);if(!tx)return;
    expDate=parseDS(tx.date);
    document.getElementById('expDateTxt').textContent=fmtDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId;autoType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDateTxt').textContent='Today — '+fmtDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));expKType='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDateTxt').textContent=fmtDD(d);});
}
function autoType(t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKType=t;}
function pickType(el,t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKType=t;}

/* ── Income form ── */
function prepInc(){
  const isEdit=editIncId!==null;
  document.getElementById('incSheetTtl').textContent=isEdit?'Edit Income':'Add Income';
  document.getElementById('incSaveBtn').textContent=isEdit?'Update Income':'Save Income';
  document.getElementById('incBanner').style.display=isEdit?'':'none';
  document.getElementById('incDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isEdit){
    const item=DB.income.find(i=>i.id===editIncId);if(!item)return;
    incDate=parseDS(item.date);
    document.getElementById('incDateTxt').textContent=fmtDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDateTxt').textContent='Today — '+fmtDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value='';document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDateTxt').textContent=fmtDD(d);});
}

/* ─ Edit tap ─ */
function editExp(id){
  const el=document.getElementById('exp-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editExpId=id;openSheet('expSheet');
}
function editInc(id){
  const el=document.getElementById('inc-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIncId=id;openSheet('incSheet');
}

/* ─ Save ─ */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  const cat=getEC(catId);const type=cat?cat.type:(expKType||'needs');
  if(editExpId){
    const i=DB.transactions.findIndex(t=>t.id===editExpId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    showToast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate));
    showToast('✓ Expense saved','ok');
  }
  saveDB();closeSheet('expSheet');renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  if(editIncId){
    const i=DB.income.findIndex(x=>x.id===editIncId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    showToast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate));
    showToast('✓ Income saved','ok');
  }
  saveDB();closeSheet('incSheet');renderAll();
}
function delExp(){showConfirm('Delete expense?','This cannot be undone.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editExpId);saveDB();closeSheet('expSheet');renderAll();showToast('Deleted','ok');});}
function delInc(){showConfirm('Delete income entry?','This cannot be undone.',()=>{DB.income=DB.income.filter(i=>i.id!==editIncId);saveDB();closeSheet('incSheet');renderAll();showToast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE-TO-DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,cx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;cx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault();cx=e.touches[0].clientX;
  const sh=sx-cx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,88)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-cx;const el=document.getElementById(id);
  if(dx>70){
    if(el)el.style.transform='translateX(-88px)';
    const realId=id.replace(/^(exp-|inc-)/,'');
    showConfirm('Delete entry?','This cannot be undone.',()=>{
      if(isInc)DB.income=DB.income.filter(i=>i.id!==realId);
      else DB.transactions=DB.transactions.filter(t=>t.id!==realId);
      saveDB();renderAll();showToast('Deleted','ok');
    },()=>{if(el)el.style.transform='';});
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showConfirm(title,text,ok,cx){
  _cfOk=ok;_cfCx=cx||null;
  document.getElementById('cfTitle').textContent=title;
  document.getElementById('cfText').textContent=text;
  document.getElementById('confirmDlg').classList.add('on');
}
function closeConfirm(){
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;
}
document.getElementById('cfOkBtn').onclick=()=>{
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfOk){_cfOk();_cfOk=null;}
};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
const hexC={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
function renderCatSheet(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${hexC[c.type]||'#888'}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chExpCT('${c.id}',this.value)">${['needs','wants','culture','unexpected'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}</select><button class="cm-del" onclick="rmExpC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="ncn" placeholder="New category…" type="text"/><select class="fselect" id="nct" style="width:110px;font-size:12px;padding:8px 28px 8px 8px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="culture">📚 Culture</option><option value="unexpected">⚡ Unexpected</option></select><button class="add-btn" onclick="addExpC()">Add</button></div>`;
  body.innerHTML=h;
}
function chExpCT(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSheet();}}
function rmExpC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSheet();renderAll();}
function addExpC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){showToast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSheet();showToast('✓ Added','ok');}

function renderIncCatSheet(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--income)':'var(--passive)';
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${clr}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type" style="color:${clr}">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chIncCT('${c.id}',this.value)"><option value="active"${c.type==='active'?' selected':''}>Active</option><option value="passive"${c.type==='passive'?' selected':''}>Passive</option></select><button class="cm-del" onclick="rmIncC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="nin" placeholder="New income category…" type="text"/><select class="fselect" id="nit" style="width:100px;font-size:12px;padding:8px 28px 8px 8px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-btn inc" onclick="addIncC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIncCT(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSheet();}}
function rmIncC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSheet();}
function addIncC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){showToast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSheet();showToast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   DIVIDEND PULL (InvestTracker integration)
═══════════════════════════════════════════════════ */
function pullDividends(){
  const sel=document.getElementById('divCatSel');
  if(sel){
    sel.innerHTML='';
    DB.incCats.filter(c=>c.type==='passive').forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
    // pre-select "Dividends" if it exists
    const divCat=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
    if(divCat)sel.value=divCat.id;
  }
  openSheet('divSheet');
}
function prepDivSheet(){
  const sel=document.getElementById('divCatSel');
  sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivFile(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{ document.getElementById('divPaste').value=ev.target.result; };
  r.readAsText(f); e.target.value='';
}
function importDividends(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCatSel').value;
  if(!raw){showToast('Paste or upload dividend data','err');return;}
  let added=0,skipped=0;
  const lines=raw.split(/\r?\n/).filter(l=>l.trim());
  lines.forEach(line=>{
    // Skip header-like lines
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/)) return;
    // Split by comma or tab
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    // Find date, ticker/desc, amount
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{
      if(!dt){const pd=parseDate(p);if(pd)dt=pd;}
      if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);
      if(!desc&&isNaN(parseFloat(p))&&!parseDate(p))desc=p;
    });
    if(!dt||!amt){skipped++;return;}
    // Avoid duplicates
    const exists=DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId);
    if(exists){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSheet');renderAll();
  showToast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   CSV / XLSX IMPORT  (FIXED: robust number parsing)
═══════════════════════════════════════════════════ */
function setImpType(t){
  impType=t;
  document.getElementById('itExp').className='itbtn'+(t==='expense'?' on-exp':'');
  document.getElementById('itInc').className='itbtn'+(t==='income'?' on-inc':'');
  updImpCatDd();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZone').classList.remove('hover');const f=e.dataTransfer.files[0];if(f)processFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)processFile(f);e.target.value='';}

function processFile(f){
  const nm=f.name.toLowerCase();
  if(nm.endsWith('.csv')){
    const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);
  } else if(nm.endsWith('.xlsx')||nm.endsWith('.xls')){
    const r=new FileReader();r.onload=ev=>parseXLSX_async(ev.target.result);r.readAsArrayBuffer(f);
  } else showToast('Upload CSV or Excel file','err');
}

/* ── Rock-solid CSV parser ── */
function parseCSV(text){
  // Normalise line endings, strip BOM
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n');
  // Find first non-empty line as header
  let hi=0; while(hi<lines.length&&!lines[hi].trim()) hi++;
  if(hi>=lines.length){showToast('Empty file','err');return;}
  stmtHdrs=csvLine(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim()) continue;
    const vals=csvLine(lines[i]);
    if(vals.every(v=>!v.trim())) continue;
    const row={};
    stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){showToast('No data rows found','err');return;}
  showMapper();
}

/* RFC-4180 compliant CSV line splitter */
function csvLine(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(inQ&&line[i+1]==='"'){cur+='"';i++;}
      else inQ=!inQ;
    } else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);
  return res.map(s=>s.replace(/^"|"$/g,''));
}

/* ── XLSX via DecompressionStream (async) ── */
async function parseXLSX_async(buf){
  showToast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const skey=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const sheet=zip[skey]||'';
    const rows=parseSheetXML(sheet,ss);
    if(!rows.length){showToast('No data in sheet','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){showToast('No data rows found','err');return;}
    showMapper();
  }catch(e){showToast('Excel parse failed — try CSV export','err');console.error(e);}
}

async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf);
  const files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true);
    const csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true);
    const exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl;
    const cd=bytes.slice(ds,ds+csz);
    if(comp===0){files[fn]=new TextDecoder().decode(cd);}
    else if(comp===8){
      try{
        if(typeof DecompressionStream!=='undefined'){
          const ds2=new DecompressionStream('deflate-raw');
          const w=ds2.writable.getWriter(),r2=ds2.readable.getReader();
          w.write(cd);w.close();
          const chunks=[];let done=false;
          while(!done){const{value,done:d}=await r2.read();if(d){done=true;}else chunks.push(value);}
          const total=chunks.reduce((s,c)=>s+c.length,0);
          const out=new Uint8Array(total);let pos=0;
          chunks.forEach(c=>{out.set(c,pos);pos+=c.length;});
          files[fn]=new TextDecoder().decode(out);
        }
      }catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}

function parseSSXML(xml){
  if(!xml)return[];
  const res=[];
  const re=/<si>([\s\S]*?)<\/si>/g;let m;
  while((m=re.exec(xml))!==null){
    // Extract all <t> text within this <si>
    const txt=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));
    res.push(txt.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));
  }
  return res;
}

function parseSheetXML(xml,ss){
  if(!xml)return[];
  const rows=[];
  const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;
  while((rm=rRe.exec(xml))!==null){
    const rowXml=rm[1];const cells=[];
    const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;
    while((cm=cRe.exec(rowXml))!==null){
      const attrs=cm[1],inner=cm[2];
      const t=(attrs.match(/\bt="([^"]+)/)||[])[1]||'';
      const v=(inner.match(/<v>([^<]*)<\/v>/)||[])[1]||'';
      const fi=(inner.match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';
      let val='';
      if(fi)val=fi;
      else if(t==='s')val=ss[parseInt(v)]||'';
      else if(t==='str')val=v;
      else val=v;  // numeric or date serial — keep as string, parseAmount handles it
      cells.push(val);
    }
    if(cells.length)rows.push(cells);
  }
  return rows;
}

/* ── Column mapper ── */
function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  // Auto-detect
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  document.getElementById('mCat').value=pick(['categ','type'])||'';
  updImpCatDd();
  renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCatDd(){
  const sel=document.getElementById('impDefCat');sel.innerHTML='';
  (impType==='income'?DB.incCats:DB.expCats).forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
}
function colVal(row,selId){
  const idx=parseInt(document.getElementById(selId).value);
  if(isNaN(idx))return'';
  return String(Object.values(row)[idx]||'').trim();
}

/* ── FIXED: parseAmount — handles all bank statement formats ── */
function parseAmount(s){
  if(s===null||s===undefined)return 0;
  let str=String(s).trim();
  if(!str||str==='—'||str==='-'||str.toLowerCase()==='nil')return 0;
  // Handle parentheses for negative: (123.45) → -123.45
  const neg=str.startsWith('(')||str.startsWith('-');
  // Strip everything except digits, dot, comma
  str=str.replace(/[^0-9.,]/g,'');
  if(!str)return 0;
  // Handle comma as thousands separator (1,234.56) vs decimal (1.234,56)
  const lastComma=str.lastIndexOf(','),lastDot=str.lastIndexOf('.');
  if(lastComma>lastDot){
    // European format: 1.234,56 — comma is decimal
    str=str.replace(/\./g,'').replace(',','.');
  } else {
    // Standard: 1,234.56 — comma is thousands
    str=str.replace(/,/g,'');
  }
  const n=parseFloat(str);
  return isNaN(n)?0:(neg?-Math.abs(n):n);
}

/* ── FIXED: parseDate — handles all common SG bank formats ── */
function parseDate(s){
  if(!s)return null;
  let str=String(s).trim().replace(/^"|"$/g,'');
  if(!str)return null;
  // Already ISO
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD/MM/YYYY or DD-MM-YYYY
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{
    const[,a,b,y]=m;const yr=y.length===2?'20'+y:y;
    // SG/UK: DD/MM
    return`${yr}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;
  }}
  // YYYY/MM/DD
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD MMM YYYY or DD MMM YY
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{
    const mo3=m[2].toLowerCase().slice(0,3);
    const yr=m[3].length===2?'20'+m[3]:m[3];
    return`${yr}-${mo[mo3]||'01'}-${m[1].padStart(2,'0')}`;
  }}
  // MMM DD YYYY
  if((m=str.match(/^([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})$/))){{
    const yr=m[3];
    return`${yr}-${mo[m[1].toLowerCase()]||'01'}-${m[2].padStart(2,'0')}`;
  }}
  // Excel date serial (numeric)
  const serial=parseFloat(str);
  if(!isNaN(serial)&&serial>1000&&serial<100000){
    // Excel epoch is 1900-01-01 (serial 1), but has leap-year bug so offset by 25569 for Unix epoch
    const d=new Date((serial-25569)*86400*1000);
    if(!isNaN(d.getTime()))return dstr(d);
  }
  // Native parse fallback
  const nd=new Date(str);
  if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}

function renderPreview(){
  const pvBox=document.getElementById('prevBox'); pvBox.className='prev-box on';
  const pv=document.getElementById('prevRows');
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(row=>{
    const a=parseAmount(colVal(row,'mAmt')),d=parseDate(colVal(row,'mDate'));
    if(d&&a!==0)valid++,total+=Math.abs(a); else skipped++;
  });
  document.getElementById('prevCt').textContent=`(${valid} valid / ${parsedRows.length} total)`;
  document.getElementById('statR').textContent=valid;
  document.getElementById('statT').textContent=S2(total);
  document.getElementById('statD').textContent=skipped;
  const sample=parsedRows.slice(0,5);
  pv.innerHTML=sample.map(row=>{
    const d=parseDate(colVal(row,'mDate'))||'?';
    const desc=colVal(row,'mDesc')||'—';
    const a=parseAmount(colVal(row,'mAmt'));
    return`<div class="prev-row"><div class="prev-dt">${d}</div><div class="prev-desc" title="${esc(desc)}">${esc(desc)}</div><div class="prev-amt ${impType==='income'?'inc-a':'exp-a'}">${impType==='income'?'+':'−'}${S2(Math.abs(a))}</div></div>`;
  }).join('');
}

/* ── Keyword-based auto-category ── */
const EXP_KW=[
  [/grab|gojek|taxi|mrt|bus|ez.link|comfortdelgro|transport/i,'Transport'],
  [/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart|shop.n.save/i,'Groceries'],
  [/restaurant|cafe|café|kopi|hawker|food|mcdonald|kfc|subway|starbucks|din.tai|din tai|dining/i,'Dining Out'],
  [/netflix|spotify|steam|cinema|shaw|cathay|movie|entertainment|game/i,'Entertainment'],
  [/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|doctor|dental/i,'Medical'],
  [/insurance|prudential|aia|great.eastern|aviva|manulife|tokio/i,'Insurance'],
  [/book|course|education|udemy|coursera|skillsfuture|training/i,'Books & Edu'],
  [/gym|fitness|yoga|spa|wellness|massage/i,'Gym / Wellness'],
  [/iras|tax/i,'Tax'],
  [/repair|renovation|plumb|electrician/i,'Repairs'],
];
const INC_KW=[
  [/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],
  [/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],
  [/bonus/i,'Bonus'],[/freelance|consulting/i,'Freelance'],
];

function doImport(){
  const defCatId=document.getElementById('impDefCat').value;
  let added=0,skipped=0;
  parsedRows.forEach(row=>{
    const dt=parseDate(colVal(row,'mDate'));
    const amt=parseAmount(colVal(row,'mAmt'));
    const desc=colVal(row,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCatId;
    if(impType==='expense'){
      for(const[re,name] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getEC(catId);
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'needs',note:desc});
    }else{
      for(const[re,name] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getIC(catId);
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'active',note:desc});
    }
    added++;
  });
  saveDB();closeSheet('importSheet');renderAll();
  showToast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];
  document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   EXPORT / RESTORE
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();
  URL.revokeObjectURL(u);showToast('✓ Exported','ok');
}
function importBackupPrompt(){document.getElementById('backupIn').click();}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);if(d.transactions){DB=d;if(!DB.budgets)DB.budgets={...DEF_BUDGETS};saveDB();renderAll();showToast('✓ Restored','ok');}else showToast('Invalid file','err');}
    catch{showToast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let tt;
function showToast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   MISC
═══════════════════════════════════════════════════ */
function goToday(){
  const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  if(months().includes(cur)){selMonth=cur;renderAll();}
}

window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal-pop')&&!e.target.closest('.date-btn'))
    document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<link rel="manifest" href="manifest.json"/>
<link rel="apple-touch-icon" href="icon-192.png"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
/* ══════════════════════════════════════
   DESIGN TOKENS — CHAMPAGNE EARTHY THEME
══════════════════════════════════════ */
:root{
  /* Backgrounds — warm champagne */
  --bg:        #f5efe6;
  --bg2:       #ede5d8;
  --bg3:       #e3d9c8;
  --bg4:       #d4c8b4;
  --bg-card:   #faf6f0;
  --bg-deep:   #c8b99a;

/* Borders */
–border:    rgba(139,118,90,0.18);
–border2:   rgba(139,118,90,0.32);

/* Text */
–text:      #2d2417;
–text2:     #6b5a44;
–text3:     #9c8a73;
–text-inv:  #faf6f0;

/* Kakeibo accent palette */
–needs:     #4a7c6f;   /* teal-green */
–needs-bg:  rgba(74,124,111,0.10);
–wants:     #b5601a;   /* burnt sienna */
–wants-bg:  rgba(181,96,26,0.10);
–culture:   #7055a0;   /* muted purple */
–culture-bg:rgba(112,85,160,0.10);
–unexpected:#a07820;   /* amber-gold */
–unexpected-bg:rgba(160,120,32,0.10);

/* Income */
–income:    #2e7d55;
–income-bg: rgba(46,125,85,0.10);
–passive:   #1e6a8a;
–passive-bg:rgba(30,106,138,0.10);

/* Semantic */
–positive:  #2e7d55;
–negative:  #b03a2e;
–accent:    #b5601a;
–gold:      #a07820;

/* Budget deviation */
–over:      #b03a2e;
–over-bg:   rgba(176,58,46,0.08);
–under:     #2e7d55;
–under-bg:  rgba(46,125,85,0.08);

/* Layout */
–radius:    14px;
–radius-sm: 9px;
–tab-h:     58px;
–header-h:  62px;
–safe-top:  env(safe-area-inset-top,0px);
–safe-bot:  env(safe-area-inset-bottom,0px);

/* Typography */
–font-serif: ‘Lora’, Georgia, serif;
–font-sans:  ‘IBM Plex Sans’, ‘Helvetica Neue’, sans-serif;
–font-mono:  ‘IBM Plex Mono’, ‘Courier New’, monospace;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{height:100%}
body{
font-family:var(–font-sans);
background:var(–bg);
color:var(–text);
height:100%;
overflow:hidden;
-webkit-font-smoothing:antialiased;
-webkit-tap-highlight-color:transparent;
user-select:none;
font-size:14px;
line-height:1.5;
}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(–bg4);border-radius:3px}

/* ══════════════════════════════════════
SHELL
══════════════════════════════════════ */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}

.header{
flex-shrink:0;
height:calc(var(–header-h) + var(–safe-top));
padding-top:var(–safe-top);
background:var(–bg);
border-bottom:1px solid var(–border2);
display:flex;align-items:flex-end;
padding-bottom:12px;padding-inline:20px;gap:10px;
z-index:50;position:relative;
}
.header-title{
font-family:var(–font-serif);
font-size:21px;font-weight:700;
letter-spacing:-.3px;flex:1;
color:var(–text);
}
.header-title em{color:var(–accent);font-style:italic}
.header-pill{
font-family:var(–font-mono);font-size:11px;
color:var(–text2);background:var(–bg3);
border:1px solid var(–border2);border-radius:20px;
padding:4px 11px;cursor:pointer;transition:all .2s;
}
.header-pill:active{transform:scale(.96)}

.content-area{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}

.tab-bar{
flex-shrink:0;
height:calc(var(–tab-h) + var(–safe-bot));
padding-bottom:var(–safe-bot);
background:var(–bg-card);
border-top:1.5px solid var(–border2);
display:flex;align-items:stretch;z-index:50;
}
.tab-item{
flex:1;display:flex;flex-direction:column;
align-items:center;justify-content:center;gap:3px;
cursor:pointer;padding-top:7px;
transition:all .2s;-webkit-tap-highlight-color:transparent;
}
.tab-item:active{transform:scale(.9)}
.tab-icon{font-size:19px;transition:transform .2s}
.tab-item.active .tab-icon{transform:scale(1.12)}
.tab-label{font-size:10px;font-weight:600;color:var(–text3);letter-spacing:.6px;text-transform:uppercase;font-family:var(–font-sans)}
.tab-item.active .tab-label{color:var(–accent)}

/* ══════════════════════════════════════
PAGES
══════════════════════════════════════ */
.page{display:none;animation:pgIn .22s ease;padding-bottom:24px}
.page.active{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}

/* ══════════════════════════════════════
COMMON LAYOUT PIECES
══════════════════════════════════════ */
.sec{padding:14px 16px 0}
.sec-title{
font-family:var(–font-serif);font-size:12px;font-weight:600;
color:var(–text3);letter-spacing:1.8px;text-transform:uppercase;
margin-bottom:10px;padding-left:2px;
}
.card{
background:var(–bg-card);
border:1px solid var(–border);
border-radius:var(–radius);
overflow:hidden;
}

/* ── Hero ── */
.hero{
margin:14px 16px 10px;
background:var(–text);
border-radius:18px;
padding:22px 20px 18px;
position:relative;overflow:hidden;
}
.hero::after{
content:’’;position:absolute;
top:-40px;right:-30px;
width:140px;height:140px;
border-radius:50%;
background:rgba(255,255,255,.04);
pointer-events:none;
}
.hero-eyebrow{
font-family:var(–font-mono);font-size:10px;
color:rgba(255,255,255,.5);letter-spacing:2px;
text-transform:uppercase;margin-bottom:6px;
}
.hero-net{
font-family:var(–font-serif);font-size:40px;font-weight:700;
letter-spacing:-1.5px;line-height:1;color:#fff;
transition:color .3s;
}
.hero-net.pos{color:#7ee8a8}
.hero-net.neg{color:#f09090}
.hero-row{display:flex;gap:20px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}
.hero-item{}
.hero-item-lbl{font-size:10px;color:rgba(255,255,255,.45);letter-spacing:.8px;text-transform:uppercase;margin-bottom:3px;font-family:var(–font-sans)}
.hero-item-val{font-family:var(–font-mono);font-size:13px;font-weight:500;color:#fff}
.hero-item-val.g{color:#7ee8a8}
.hero-item-val.r{color:#f09090}
.hero-item-val.b{color:#90c8f0}

/* ── Month scroller ── */
.month-scroll{display:flex;gap:7px;padding:4px 16px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.month-scroll::-webkit-scrollbar{display:none}
.mchip{
flex-shrink:0;padding:6px 13px;border-radius:18px;
font-size:12px;font-weight:500;white-space:nowrap;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);cursor:pointer;transition:all .16s;
font-family:var(–font-sans);
}
.mchip.on{background:var(–accent);border-color:var(–accent);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── Kakeibo summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 16px;margin-top:2px}
.kk-card{
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:13px 12px;
position:relative;overflow:hidden;
}
.kk-card::before{
content:’’;position:absolute;left:0;top:0;bottom:0;
width:3px;border-radius:0 2px 2px 0;
}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.culture::before{background:var(–culture)}
.kk-card.unexpected::before{background:var(–unexpected)}
.kk-lbl{font-size:10px;color:var(–text3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px;font-family:var(–font-sans)}
.kk-amt{font-family:var(–font-mono);font-size:17px;font-weight:500;color:var(–text)}
.kk-sub{font-size:10px;color:var(–text3);margin-top:2px;font-family:var(–font-sans)}

/* ── Transaction list ── */
.tx-wrap{position:relative;border-radius:var(–radius-sm);margin-bottom:6px;overflow:hidden}
.tx-del-bg{
position:absolute;right:0;top:0;bottom:0;width:80px;
background:rgba(176,58,46,.15);
display:flex;align-items:center;justify-content:center;
color:var(–negative);font-size:18px;
border-radius:0 var(–radius-sm) var(–radius-sm) 0;
}
.tx-item{
display:flex;align-items:center;gap:11px;
padding:11px 13px;
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);cursor:pointer;
position:relative;overflow:hidden;
transition:border-color .15s;will-change:transform;
}
.tx-item::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-item.needs::before{background:var(–needs)}
.tx-item.wants::before{background:var(–wants)}
.tx-item.culture::before{background:var(–culture)}
.tx-item.unexpected::before{background:var(–unexpected)}
.tx-item.income::before{background:var(–income)}
.tx-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.tx-item.needs .tx-ico{background:var(–needs-bg)}
.tx-item.wants .tx-ico{background:var(–wants-bg)}
.tx-item.culture .tx-ico{background:var(–culture-bg)}
.tx-item.unexpected .tx-ico{background:var(–unexpected-bg)}
.tx-item.income .tx-ico{background:var(–income-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–text)}
.tx-sub{font-size:11px;color:var(–text3);margin-top:1px}
.tx-amt{font-family:var(–font-mono);font-size:14px;font-weight:500;flex-shrink:0;color:var(–text)}
.tx-item.income .tx-amt{color:var(–income)}
.tx-date-lbl{
font-size:11px;color:var(–text3);letter-spacing:.7px;
padding:11px 4px 5px;font-family:var(–font-mono);
}

/* ── FAB ── */
.fab{
position:fixed;
bottom:calc(var(–tab-h) + var(–safe-bot) + 14px);
right:calc(50% - 215px + 14px);
width:54px;height:54px;border-radius:16px;
background:var(–accent);border:none;color:#fff;
font-size:22px;cursor:pointer;
box-shadow:0 6px 20px rgba(181,96,26,.35);
display:flex;align-items:center;justify-content:center;
transition:all .2s;z-index:100;
}
.fab:active{transform:scale(.91)}

/* ══════════════════════════════════════
BUDGET VS ACTUAL TABLE
══════════════════════════════════════ */
.bvsa-table{width:100%;border-collapse:collapse;font-size:11.5px;table-layout:fixed}
.bvsa-table th{
padding:7px 6px;color:var(–text3);font-weight:600;
font-family:var(–font-sans);font-size:9.5px;letter-spacing:.5px;
text-transform:uppercase;border-bottom:1.5px solid var(–border2);
text-align:right;background:var(–bg2);white-space:nowrap;overflow:hidden;
}
.bvsa-table th:first-child{text-align:left}
.bvsa-table th:nth-child(1){width:28%}
.bvsa-table th:nth-child(2){width:18%}
.bvsa-table th:nth-child(3){width:18%}
.bvsa-table th:nth-child(4){width:36%}
.bvsa-table td{
padding:8px 6px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11px;
text-align:right;vertical-align:middle;
}
.bvsa-table td:first-child{text-align:left}
.bvsa-table tr:last-child td{border-bottom:none}
.bvsa-cat-name{
font-family:var(–font-sans);font-size:12px;font-weight:500;
display:flex;align-items:center;gap:5px;white-space:nowrap;
}
.bvsa-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.bvsa-over{color:var(–over)}
.bvsa-under{color:var(–under)}
/* Dev cell: two lines - amount on top, % below */
.dev-cell{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dev-amt{font-size:11px;font-weight:600;font-family:var(–font-mono);white-space:nowrap}
.dev-pct{font-size:10px;font-family:var(–font-mono);opacity:.8;white-space:nowrap}
.dev-cell.over .dev-amt,.dev-cell.over .dev-pct{color:var(–over)}
.dev-cell.under .dev-amt,.dev-cell.under .dev-pct{color:var(–under)}
.dev-cell.zero .dev-amt,.dev-cell.zero .dev-pct{color:var(–text3)}
.bvsa-total-row td{
font-weight:700;border-top:1.5px solid var(–border2);
background:var(–bg2);font-family:var(–font-mono);font-size:11px;
border-bottom:none;
}

/* ── Budget edit ── */
.budget-edit-row{
display:flex;align-items:center;gap:10px;
padding:10px 0;border-bottom:1px solid var(–border);
}
.budget-edit-row:last-of-type{border-bottom:none}
.budget-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.budget-edit-label{flex:1;font-size:13px;font-weight:500;color:var(–text)}
.budget-input{
width:100px;background:var(–bg3);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:8px 10px;outline:none;text-align:right;
user-select:text;-webkit-user-select:text;
}
.budget-input:focus{border-color:var(–accent)}

/* ══════════════════════════════════════
LINE CHART — 6-MONTH TREND
══════════════════════════════════════ */
.line-chart-wrap{padding:4px 0 8px;overflow:hidden}
.line-chart-svg{width:100%;display:block}
.line-chart-legend{
display:flex;gap:14px;padding:4px 4px 0;flex-wrap:wrap;
}
.lc-legend-item{
display:flex;align-items:center;gap:5px;
font-size:11px;color:var(–text2);font-family:var(–font-sans);
}
.lc-legend-dot{width:10px;height:3px;border-radius:2px;flex-shrink:0}

/* ══════════════════════════════════════
NET POSITION + YTD TABLE
══════════════════════════════════════ */
.net-tbl{width:100%;border-collapse:collapse;font-size:12px}
.net-tbl th{
padding:7px 9px;color:var(–text3);font-size:10px;
font-weight:600;letter-spacing:.5px;text-transform:uppercase;
border-bottom:1.5px solid var(–border2);text-align:right;
font-family:var(–font-sans);background:var(–bg2);
}
.net-tbl th:first-child{text-align:left}
.net-tbl td{
padding:9px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11.5px;text-align:right;
}
.net-tbl td:first-child{text-align:left;font-family:var(–font-sans);font-size:12px;font-weight:500}
.net-tbl tr:last-child td{border-bottom:none}
.net-tbl .on-row td{font-weight:700;background:rgba(181,96,26,.05)}
.pos{color:var(–positive)}
.neg{color:var(–negative)}

/* ── Analytics bar ── */
.bar-row{display:flex;align-items:center;gap:9px;margin-bottom:7px}
.bar-lbl{font-size:11.5px;width:95px;flex-shrink:0;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar-track{flex:1;height:7px;background:var(–bg3);border-radius:4px;overflow:hidden}
.bar-fill{height:100%;border-radius:4px;transition:width .5s cubic-bezier(.34,1.56,.64,1)}
.bar-val{font-family:var(–font-mono);font-size:11px;color:var(–text2);width:60px;text-align:right;flex-shrink:0}

/* ── Donut ── */
.donut-wrap{flex-shrink:0;position:relative;width:90px;height:90px}
.donut-wrap svg{width:90px;height:90px}
.donut-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.donut-ctr-val{font-family:var(–font-mono);font-size:12px;font-weight:500;color:var(–text)}
.donut-section{display:flex;align-items:center;gap:14px;padding:10px 0}
.donut-legend{flex:1;display:flex;flex-direction:column;gap:5px}
.lg-row{display:flex;align-items:center;gap:7px;font-size:11.5px}
.lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.lg-lbl{flex:1;color:var(–text2)}
.lg-pct{font-family:var(–font-mono);font-size:11px;color:var(–text3)}

/* ══════════════════════════════════════
BOTTOM SHEET
══════════════════════════════════════ */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .28s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{
position:fixed;bottom:0;left:50%;
transform:translateX(-50%) translateY(100%);
width:100%;max-width:430px;
background:var(–bg-card);
border-radius:22px 22px 0 0;
border:1px solid var(–border2);border-bottom:none;
z-index:201;
transition:transform .32s cubic-bezier(.32,.72,0,1);
max-height:93vh;display:flex;flex-direction:column;
padding-bottom:var(–safe-bot);
}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sheet-handle{width:34px;height:4px;background:var(–bg4);border-radius:2px;margin:11px auto 0;flex-shrink:0}
.sheet-hdr{
padding:15px 18px 11px;display:flex;align-items:center;
justify-content:space-between;flex-shrink:0;
border-bottom:1px solid var(–border);
}
.sheet-ttl{font-family:var(–font-serif);font-size:17px;font-weight:700;color:var(–text)}
.sheet-x{
width:27px;height:27px;border-radius:50%;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);font-size:13px;cursor:pointer;
display:flex;align-items:center;justify-content:center;
transition:all .18s;
}
.sheet-x:active{transform:scale(.88)}
.sheet-body{flex:1;overflow-y:auto;padding:15px 18px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:15px}
.flbl{
font-size:10.5px;color:var(–text3);letter-spacing:1px;
text-transform:uppercase;margin-bottom:6px;display:block;
font-family:var(–font-mono);
}
.finput,.fselect{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-sans);font-size:15px;
padding:11px 13px;outline:none;
-webkit-appearance:none;appearance:none;
transition:border-color .2s;
user-select:text;-webkit-user-select:text;
}
.finput:focus,.fselect:focus{border-color:var(–accent)}
.finput::placeholder{color:var(–text3)}
.fselect{
cursor:pointer;
background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘11’ height=‘7’%3E%3Cpath d=‘M1 1l4.5 4.5L10 1’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);
background-repeat:no-repeat;background-position:right 12px center;
padding-right:32px;
}
.famt-wrap{
display:flex;align-items:center;
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);overflow:hidden;
transition:border-color .2s;
}
.famt-wrap:focus-within{border-color:var(–accent)}
.famt-cur{padding:11px 8px 11px 13px;font-family:var(–font-mono);font-size:14px;color:var(–text3);flex-shrink:0}
.famt-inp{
flex:1;background:none;border:none;color:var(–text);
font-family:var(–font-mono);font-size:19px;font-weight:500;
padding:9px 13px 9px 0;outline:none;
letter-spacing:-.5px;user-select:text;-webkit-user-select:text;
}
.famt-inp::placeholder{color:var(–text3);font-size:19px}

/* ── Type pills ── */
.type-pills{display:flex;gap:7px;flex-wrap:wrap}
.tpill{
padding:7px 13px;border-radius:18px;font-size:12.5px;font-weight:500;
border:1.5px solid;cursor:pointer;transition:all .16s;
display:flex;align-items:center;gap:4px;font-family:var(–font-sans);
}
.tpill:active{transform:scale(.94)}
.tpill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.tpill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.tpill[data-t=“culture”]{border-color:var(–culture);color:var(–culture)}
.tpill[data-t=“unexpected”]{border-color:var(–unexpected);color:var(–unexpected)}
.tpill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.tpill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.tpill.on[data-t=“culture”]{background:var(–culture);color:#fff}
.tpill.on[data-t=“unexpected”]{background:var(–unexpected);color:#fff}

/* ── Calendar ── */
.date-btn{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:11px 13px;cursor:pointer;text-align:left;
display:flex;align-items:center;gap:9px;transition:border-color .2s;
}
.date-btn:active{border-color:var(–accent)}
.cal-pop{
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius);padding:12px 10px;margin-top:7px;display:none;
width:100%;
}
.cal-pop.on{display:block}
.cal-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-nav{
width:30px;height:30px;border-radius:7px;background:var(–bg3);
border:1px solid var(–border);color:var(–text);font-size:15px;
cursor:pointer;display:flex;align-items:center;justify-content:center;
transition:all .13s;
}
.cal-nav:active{transform:scale(.88)}
.cal-my{font-family:var(–font-serif);font-size:15px;font-weight:700;color:var(–text)}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:32px;gap:2px}
.cal-dn{text-align:center;font-size:9px;color:var(–text3);letter-spacing:.3px;height:22px;display:flex;align-items:center;justify-content:center;font-family:var(–font-mono)}
.cal-d{
width:100%;height:32px;display:flex;align-items:center;justify-content:center;
font-size:12px;border-radius:6px;cursor:pointer;
transition:all .13s;color:var(–text);line-height:1;
}
.cal-d:not(.empty):hover{background:var(–bg3)}
.cal-d.today{color:var(–accent);font-weight:700}
.cal-d.sel{background:var(–accent);color:#fff;font-weight:700}
.cal-d.empty{pointer-events:none}
.cal-d:active:not(.empty){transform:scale(.88)}

/* ── Buttons ── */
.btn{
width:100%;padding:14px;border-radius:var(–radius-sm);
background:var(–accent);border:none;color:#fff;
font-family:var(–font-sans);font-size:15px;font-weight:600;
cursor:pointer;transition:all .18s;margin-top:4px;
}
.btn:active{transform:scale(.97);opacity:.92}
.btn.inc{background:var(–income);color:#fff}
.btn.danger{
background:rgba(176,58,46,.1);color:var(–negative);
border:1px solid rgba(176,58,46,.25);margin-top:9px;
}
.edit-banner{
background:rgba(181,96,26,.08);border:1px solid rgba(181,96,26,.2);
border-radius:var(–radius-sm);padding:8px 11px;margin-bottom:12px;
font-size:12px;color:var(–accent);display:flex;align-items:center;gap:7px;
}

/* ── Category manage ── */
.cm-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–border)}
.cm-row:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-name{font-size:13px;font-weight:500;color:var(–text)}
.cm-type{font-size:10.5px;color:var(–text3);margin-top:1px}
.cm-del{width:27px;height:27px;border-radius:7px;background:rgba(176,58,46,.1);border:none;color:var(–negative);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s}
.cm-del:active{transform:scale(.88)}
.add-row{display:flex;gap:7px;margin-top:13px;padding-top:13px;border-top:1px solid var(–border)}
.add-inp{flex:1;background:var(–bg2);border:1px solid var(–border2);border-radius:var(–radius-sm);color:var(–text);font-family:var(–font-sans);font-size:13.5px;padding:9px 11px;outline:none;user-select:text;-webkit-user-select:text}
.add-inp:focus{border-color:var(–accent)}
.add-btn{padding:9px 13px;background:var(–accent);border:none;border-radius:var(–radius-sm);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .18s}
.add-btn:active{transform:scale(.94)}
.add-btn.inc{background:var(–income)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:13px;padding:13px 15px;cursor:pointer;border-bottom:1px solid var(–border);transition:background .13s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.si-text{flex:1}
.si-title{font-size:13.5px;font-weight:500;color:var(–text)}
.si-sub{font-size:11.5px;color:var(–text3);margin-top:1px}
.si-arr{color:var(–text3);font-size:14px}

/* ── Toast ── */
.toast{
position:fixed;
top:calc(var(–header-h) + var(–safe-top) + 8px);
left:50%;transform:translateX(-50%) translateY(-18px);
background:var(–text);border:none;border-radius:18px;
padding:9px 18px;font-size:12.5px;font-weight:500;
z-index:400;opacity:0;transition:all .28s;
pointer-events:none;white-space:nowrap;max-width:88vw;
color:var(–text-inv);
}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–positive)}
.toast.err{background:var(–negative)}
.toast.inf{background:var(–gold)}

/* ── Confirm dialog ── */
.confirm{position:fixed;inset:0;z-index:500;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .22s}
.confirm.on{pointer-events:all;opacity:1}
.confirm-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.confirm-box{
position:relative;background:var(–bg-card);
border:1px solid var(–border2);border-radius:20px 20px 0 0;
width:100%;max-width:430px;
padding:22px 18px calc(18px + var(–safe-bot));
transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,0,1);
}
.confirm.on .confirm-box{transform:translateY(0)}
.confirm-title{font-family:var(–font-serif);font-size:16px;font-weight:700;color:var(–text);margin-bottom:6px}
.confirm-text{font-size:13px;color:var(–text2);line-height:1.5;margin-bottom:18px}
.confirm-acts{display:flex;gap:9px}
.cbn{flex:1;padding:13px;border-radius:var(–radius-sm);border:none;font-size:13.5px;font-weight:600;cursor:pointer;font-family:var(–font-sans);transition:all .18s}
.cbn:active{transform:scale(.96)}
.cbn-cancel{background:var(–bg3);color:var(–text2)}
.cbn-del{background:rgba(176,58,46,.1);color:var(–negative);border:1px solid rgba(176,58,46,.25)}

/* ── Import ── */
.import-toggle{display:flex;gap:7px;margin-bottom:13px}
.itbtn{flex:1;padding:9px;border-radius:var(–radius-sm);border:1.5px solid var(–border2);background:none;color:var(–text2);font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;font-family:var(–font-sans)}
.itbtn.on-exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itbtn.on-inc{border-color:var(–income);color:var(–income);background:var(–income-bg)}
.upload-zone{
border:2px dashed var(–border2);border-radius:var(–radius);
padding:26px 16px;text-align:center;cursor:pointer;
transition:all .18s;margin-bottom:13px;
}
.upload-zone:active,.upload-zone.hover{border-color:var(–accent);background:rgba(181,96,26,.04)}
.uz-ico{font-size:28px;margin-bottom:8px}
.uz-txt{font-size:13.5px;color:var(–text2);line-height:1.5}
.uz-sub{font-size:11px;color:var(–text3);margin-top:5px}
.col-map-row{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.cml{font-size:12px;color:var(–text2);width:85px;flex-shrink:0}
.csel{
flex:1;background:var(–bg2);border:1px solid var(–border2);
border-radius:8px;color:var(–text);font-size:12.5px;
padding:6px 9px;outline:none;-webkit-appearance:none;appearance:none;
user-select:text;-webkit-user-select:text;
}
.csel:focus{border-color:var(–accent)}
.prev-box{
background:var(–bg2);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:11px 13px;
margin-bottom:11px;display:none;
}
.prev-box.on{display:block}
.prev-title{font-size:11px;font-weight:600;margin-bottom:7px;color:var(–text2);letter-spacing:.5px;text-transform:uppercase;font-family:var(–font-sans)}
.prev-row{display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px solid var(–border);font-size:11.5px}
.prev-row:last-child{border-bottom:none}
.prev-dt{font-family:var(–font-mono);color:var(–text3);flex-shrink:0;width:75px;font-size:11px}
.prev-desc{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(–text)}
.prev-amt{font-family:var(–font-mono);font-weight:500;flex-shrink:0}
.prev-amt.exp-a{color:var(–wants)}
.prev-amt.inc-a{color:var(–income)}
.prev-stats{display:flex;gap:14px;margin-top:9px;padding-top:9px;border-top:1px solid var(–border)}
.pstat{flex:1;text-align:center}
.pstat-v{font-family:var(–font-mono);font-size:15px;font-weight:600;color:var(–text)}
.pstat-l{font-size:10px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}

/* Empty state */
.empty{text-align:center;padding:44px 18px;color:var(–text3)}
.empty-ico{font-size:36px;margin-bottom:10px}
.empty-txt{font-size:13.5px;line-height:1.5}

/* ── Analytics controls ── */
.analytics-ctrl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ac-toggle{display:flex;background:var(–bg3);border:1px solid var(–border);border-radius:8px;padding:2px;gap:2px}
.ac-btn{padding:6px 12px;border-radius:6px;border:none;background:none;color:var(–text2);font-size:12px;font-weight:500;cursor:pointer;font-family:var(–font-sans);transition:all .18s;white-space:nowrap}
.ac-btn.active{background:var(–bg-card);color:var(–text);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.ac-stat-card{background:var(–bg-card);border:1px solid var(–border);border-radius:var(–radius-sm);padding:10px 8px;text-align:center}
.ac-stat-lbl{font-size:9.5px;color:var(–text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px;font-family:var(–font-sans)}
.ac-stat-val{font-family:var(–font-mono);font-size:13px;font-weight:600;color:var(–text)}
.ac-stat-val.pos{color:var(–positive)}
.ac-stat-val.neg{color:var(–negative)}

/* ── Pie chart ── */
.pie-section{display:flex;align-items:center;gap:14px}
.pie-wrap{position:relative;flex-shrink:0;width:120px;height:120px}
.pie-ctr{
position:absolute;inset:0;display:flex;flex-direction:column;
align-items:center;justify-content:center;pointer-events:none;
text-align:center;padding:24px;
}
.pie-ctr-amt{font-family:var(–font-mono);font-size:11px;font-weight:600;color:var(–text);line-height:1.3}
.pie-ctr-lbl{font-size:9px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}
.pie-legend{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.pie-lg-row{display:flex;align-items:center;gap:6px;font-size:11px;min-width:0}
.pie-lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.pie-lg-name{flex:1;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
.pie-lg-pct{font-family:var(–font-mono);font-size:10.5px;color:var(–text3);flex-shrink:0}
.pie-lg-amt{font-family:var(–font-mono);font-size:10px;color:var(–text3);flex-shrink:0;margin-left:2px}

/* ── BVA bar+line chart ── */
.lc-legend-wrap{display:flex;gap:12px;padding:6px 2px 0;flex-wrap:wrap}
.lc-legend-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–text2);font-family:var(–font-sans)}
.lc-leg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.lc-leg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}
</style>

</head>
<body>
<div id="app">

  <!-- HEADER -->

  <div class="header">
    <div class="header-title">家計簿 <em>Kakeibo</em></div>
    <div class="header-pill" id="hdrPill" onclick="goToday()">●</div>
  </div>

  <!-- CONTENT -->

  <div class="content-area" id="contentArea">

```
<!-- ══ PAGE: JOURNAL ══ -->
<div class="page active" id="pg-journal">
  <!-- Hero net position -->
  <div class="hero" id="heroCard">
    <div class="hero-eyebrow">Net Position · <span id="heroLbl">—</span></div>
    <div class="hero-net" id="heroNet">S$ 0.00</div>
    <div class="hero-row">
      <div class="hero-item"><div class="hero-item-lbl">Income</div><div class="hero-item-val g" id="heroInc">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Expenses</div><div class="hero-item-val r" id="heroExp">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Net</div><div class="hero-item-val b" id="heroYTD">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Exp</div><div class="hero-item-val r" id="heroYTDExp">0.00</div></div>
    </div>
  </div>

  <div class="month-scroll" id="mScroll"></div>

  <!-- Kakeibo cards -->
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Kakeibo Breakdown</div>
    <div class="kk-grid">
      <div class="kk-card needs"><div class="kk-lbl">🏠 Needs</div><div class="kk-amt" id="kkNeeds">0.00</div><div class="kk-sub" id="kkNeedsCt">0 items</div></div>
      <div class="kk-card wants"><div class="kk-lbl">✨ Wants</div><div class="kk-amt" id="kkWants">0.00</div><div class="kk-sub" id="kkWantsCt">0 items</div></div>
      <div class="kk-card culture"><div class="kk-lbl">📚 Culture</div><div class="kk-amt" id="kkCulture">0.00</div><div class="kk-sub" id="kkCultureCt">0 items</div></div>
      <div class="kk-card unexpected"><div class="kk-lbl">⚡ Unexpected</div><div class="kk-amt" id="kkUnexp">0.00</div><div class="kk-sub" id="kkUnexpCt">0 items</div></div>
    </div>
  </div>

  <!-- Transactions -->
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Transactions <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px;letter-spacing:.3px">Tap=edit · Swipe=delete</span></div>
    <div style="padding:0 0" id="txList"></div>
  </div>
</div>

<!-- ══ PAGE: BUDGET ══ -->
<div class="page" id="pg-budget">
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Budget vs Actual</div>
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <div class="mchip on" id="bvMonthChip" onclick="openBudgetMonthPicker()">— Month —</div>
      <div class="mchip" onclick="openSheet('budgetEditSheet')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants)">✏️ Set Budget</div>
    </div>
    <div class="card">
      <table class="bvsa-table" id="bvsaTable">
        <thead><tr>
          <th>Category</th>
          <th>Budget</th>
          <th>Actual</th>
          <th>Deviation</th>
        </tr></thead>
        <tbody id="bvsaTbody"></tbody>
      </table>
    </div>
  </div>

  <!-- Bar+Line Budget vs Actual Chart -->
  <div class="sec" style="padding-top:16px;padding-bottom:76px">
    <div class="sec-title">Budget vs Actual — Monthly</div>
    <div class="card" style="padding:14px 12px 10px">
      <div id="bvaChartWrap">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="lc-legend-wrap" id="bvaLegend"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: ANALYTICS ══ -->
<div class="page" id="pg-analytics">
  <!-- Range selector -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Select Period</div>
    <div class="analytics-ctrl">
      <div class="ac-toggle">
        <button class="ac-btn active" id="acMonthly" onclick="setAcMode('monthly')">Monthly</button>
        <button class="ac-btn" id="acAccum" onclick="setAcMode('accum')">Accumulated</button>
      </div>
      <select class="fselect" id="acFromSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px"></select>
      <select class="fselect" id="acToSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px;display:none"></select>
    </div>
  </div>

  <!-- Summary row -->
  <div class="sec" style="padding-top:10px">
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
      <div class="ac-stat-card"><div class="ac-stat-lbl">Income</div><div class="ac-stat-val pos" id="acInc">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Expenses</div><div class="ac-stat-val neg" id="acExp">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Net</div><div class="ac-stat-val" id="acNet">0.00</div></div>
    </div>
  </div>

  <!-- Expense pie -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Expense Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="expPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="expPieSvg"></svg>
          <div class="pie-ctr" id="expPieCtr"></div>
        </div>
        <div class="pie-legend" id="expPieLgnd"></div>
      </div>
    </div>
  </div>

  <!-- Income pie -->
  <div class="sec" style="padding-top:14px;padding-bottom:76px">
    <div class="sec-title">Income Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="incPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="incPieSvg"></svg>
          <div class="pie-ctr" id="incPieCtr"></div>
        </div>
        <div class="pie-legend" id="incPieLgnd"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: INCOME ══ -->
<div class="page" id="pg-income">
  <div class="hero" style="background:linear-gradient(135deg,#1a3328 0%,#1e3d2f 100%);border-color:rgba(46,125,85,.25)">
    <div class="hero-eyebrow" style="color:rgba(126,232,168,.5)">Total Income · <span id="incLbl">—</span></div>
    <div class="hero-net pos" id="heroIncTotal">S$ 0.00</div>
    <div class="hero-row" style="border-color:rgba(126,232,168,.12)">
      <div class="hero-item"><div class="hero-item-lbl">Active</div><div class="hero-item-val g" id="heroActive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Passive</div><div class="hero-item-val b" id="heroPassive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Total</div><div class="hero-item-val g" id="heroIncYTD">0.00</div></div>
    </div>
  </div>
  <div class="month-scroll" id="incMScroll"></div>
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Income by Category</div>
    <div class="card" style="padding:13px 12px"><div id="incBars"></div></div>
  </div>
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Income Entries <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px">Tap=edit · Swipe=delete</span></div>
    <div id="incTxList"></div>
  </div>
</div>

<!-- ══ PAGE: SETTINGS ══ -->
<div class="page" id="pg-settings">
  <div class="sec"><div class="sec-title" style="padding-top:8px">Manage</div></div>
  <div class="card" style="margin:0 16px">
    <div class="si" onclick="openSheet('catSheet')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-text"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('incCatSheet')"><div class="si-ico" style="background:var(--income-bg)">💼</div><div class="si-text"><div class="si-title">Income Categories</div><div class="si-sub">Active vs passive</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('budgetEditSheet')"><div class="si-ico" style="background:var(--unexpected-bg)">🎯</div><div class="si-text"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set Kakeibo category budgets</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('importSheet')"><div class="si-ico" style="background:var(--culture-bg)">📂</div><div class="si-text"><div class="si-title">Import Statement</div><div class="si-sub">Upload CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="pullDividends()"><div class="si-ico" style="background:var(--passive-bg)">📈</div><div class="si-text"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker dividend data</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-text"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON backup</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="importBackupPrompt()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-text"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
  </div>
  <div class="sec" style="margin-top:18px">
    <div class="sec-title">Kakeibo Philosophy</div>
    <div class="card" style="margin:0;padding:13px 14px">
      <div style="display:flex;flex-direction:column;gap:9px;font-size:13px">
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--culture);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, growth</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--unexpected);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical</div></div>
      </div>
    </div>
  </div>
  <div style="text-align:center;padding:20px;font-family:var(--font-serif);font-style:italic;font-size:12px;color:var(--text3)">家計簿 · Your personal money journal</div>
</div>
```

  </div><!-- /content-area -->

  <!-- TAB BAR -->

  <div class="tab-bar">
    <div class="tab-item active" id="tab-journal" onclick="goTab('journal')"><div class="tab-icon">📔</div><div class="tab-label">Journal</div></div>
    <div class="tab-item" id="tab-budget" onclick="goTab('budget')"><div class="tab-icon">🎯</div><div class="tab-label">Budget</div></div>
    <div class="tab-item" id="tab-analytics" onclick="goTab('analytics')"><div class="tab-icon">📊</div><div class="tab-label">Analytics</div></div>
    <div class="tab-item" id="tab-income" onclick="goTab('income')"><div class="tab-icon">💰</div><div class="tab-label">Income</div></div>
    <div class="tab-item" id="tab-settings" onclick="goTab('settings')"><div class="tab-icon">⚙️</div><div class="tab-label">More</div></div>
  </div>
</div>

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<!-- TOAST -->

<div class="toast" id="toast"></div>
<!-- OVERLAY -->
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM DIALOG -->

<div class="confirm" id="confirmDlg">
  <div class="confirm-bg" onclick="closeConfirm()"></div>
  <div class="confirm-box">
    <div class="confirm-title" id="cfTitle">Delete entry?</div>
    <div class="confirm-text" id="cfText">This action cannot be undone.</div>
    <div class="confirm-acts">
      <button class="cbn cbn-cancel" onclick="closeConfirm()">Cancel</button>
      <button class="cbn cbn-del" id="cfOkBtn">Delete</button>
    </div>
  </div>
</div>

<!-- ── ADD/EDIT EXPENSE SHEET ── -->

<div class="sheet" id="expSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="expSheetTtl">Add Expense</div>
    <button class="sheet-x" onclick="closeSheet('expSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="expBanner" style="display:none">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDateTxt">Today</span></button>
      <div class="cal-pop" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur">S$</div><input class="famt-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="expCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="type-pills" id="expPills">
        <div class="tpill" data-t="needs" onclick="pickType(this,'needs')">🏠 Needs</div>
        <div class="tpill" data-t="wants" onclick="pickType(this,'wants')">✨ Wants</div>
        <div class="tpill" data-t="culture" onclick="pickType(this,'culture')">📚 Culture</div>
        <div class="tpill" data-t="unexpected" onclick="pickType(this,'unexpected')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="expNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn" id="expSaveBtn" onclick="saveExp()">Save Expense</button>
    <button class="btn danger" id="expDelBtn" style="display:none" onclick="delExp()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── ADD/EDIT INCOME SHEET ── -->

<div class="sheet" id="incSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="incSheetTtl" style="color:var(--income)">Add Income</div>
    <button class="sheet-x" onclick="closeSheet('incSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="incBanner" style="display:none;border-color:rgba(46,125,85,.25);background:var(--income-bg);color:var(--income)">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDateTxt">Today</span></button>
      <div class="cal-pop" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur" style="color:var(--income)">S$</div><input class="famt-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--income)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="incCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Income Type</label>
      <select class="fselect" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="incNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn inc" id="incSaveBtn" onclick="saveInc()">Save Income</button>
    <button class="btn danger" id="incDelBtn" style="display:none" onclick="delInc()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── BUDGET EDIT SHEET ── -->

<div class="sheet" id="budgetEditSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl">🎯 Set Budget</div>
    <button class="sheet-x" onclick="closeSheet('budgetEditSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="fg">
      <label class="flbl">Month</label>
      <select class="fselect" id="budgetMonthSel"></select>
    </div>
    <p style="font-size:12.5px;color:var(--text2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category for the selected month.</p>
    <div id="budgetEditBody"></div>
    <button class="btn" style="margin-top:14px" onclick="saveBudgets()">Save Budget</button>
  </div>
</div>

<!-- ── EXPENSE CATEGORIES SHEET ── -->

<div class="sheet" id="catSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Expense Categories</div><button class="sheet-x" onclick="closeSheet('catSheet')">✕</button></div>
  <div class="sheet-body" id="catBody"></div>
</div>

<!-- ── INCOME CATEGORIES SHEET ── -->

<div class="sheet" id="incCatSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--income)">Income Categories</div><button class="sheet-x" onclick="closeSheet('incCatSheet')">✕</button></div>
  <div class="sheet-body" id="incCatBody"></div>
</div>

<!-- ── IMPORT SHEET ── -->

<div class="sheet" id="importSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Import Statement</div><button class="sheet-x" onclick="closeSheet('importSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Upload a CSV or Excel (.xlsx) bank statement. Map columns, then import.</p>
    <div class="import-toggle">
      <button class="itbtn on-exp" id="itExp" onclick="setImpType('expense')">💸 Expenses</button>
      <button class="itbtn" id="itInc" onclick="setImpType('income')">💰 Income</button>
    </div>
    <div class="upload-zone" id="upZone" onclick="document.getElementById('stmtFile').click()"
         ondragover="event.preventDefault();this.classList.add('hover')"
         ondragleave="this.classList.remove('hover')"
         ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div>
      <div class="uz-txt">Tap to choose file<br><span style="color:var(--text3)">or drag & drop</span></div>
      <div class="uz-sub">CSV · Excel (.xlsx) · DBS · OCBC · UOB</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="sec-title" style="padding:0 0 9px">Map Columns</div>
      <div class="col-map-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="col-map-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="col-map-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="col-map-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto)</option></select></div>
      <div class="prev-box" id="prevBox">
        <div class="prev-title">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="prev-stats">
          <div class="pstat"><div class="pstat-v" id="statR">—</div><div class="pstat-l">Rows</div></div>
          <div class="pstat"><div class="pstat-v" id="statT">—</div><div class="pstat-l">Total S$</div></div>
          <div class="pstat"><div class="pstat-v" id="statD">—</div><div class="pstat-l">Skipped</div></div>
        </div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fselect" id="impDefCat"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- ── DIVIDEND PULL SHEET ── -->

<div class="sheet" id="divSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--passive)">📈 Pull Dividends</div><button class="sheet-x" onclick="closeSheet('divSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Paste dividend data from InvestTracker below. Expected format: one row per line with <strong>Date, Ticker, Amount</strong> (comma or tab separated). Or upload the exported CSV from your InvestTracker dividend page.</p>
    <div class="fg"><label class="flbl">Paste Dividend Data</label>
      <textarea class="finput" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00&#10;…"></textarea>
    </div>
    <div style="text-align:center;margin:6px 0;color:var(--text3);font-size:12px">— or —</div>
    <div class="upload-zone" onclick="document.getElementById('divFile').click()" style="padding:16px">
      <div class="uz-txt">Upload InvestTracker CSV export</div>
    </div>
    <div class="fg" style="margin-top:12px"><label class="flbl">Default Income Category</label>
      <select class="fselect" id="divCatSel"></select>
    </div>
    <button class="btn" onclick="importDividends()">Import Dividends</button>
  </div>
</div>

<!-- Hidden file inputs -->

<input type="file" id="stmtFile" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divFile"  accept=".csv,.txt"       style="display:none" onchange="handleDivFile(event)"/>
<input type="file" id="backupIn" accept=".json"            style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   DATA STORE
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EXP_CATS = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'culture'},
  {id:'c11',name:'Self-Care',type:'culture'},{id:'c12',name:'Gym / Wellness',type:'culture'},
  {id:'c13',name:'Medical',type:'unexpected'},{id:'c14',name:'Repairs',type:'unexpected'},
  {id:'c15',name:'Tax',type:'unexpected'},
];
const DEF_INC_CATS = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BUDGETS = {needs:2000, wants:800, culture:300, unexpected:500};

function loadDB(){
  try{const r=localStorage.getItem(SKEY);if(r)return JSON.parse(r);}catch(e){}
  return {transactions:[],income:[],expCats:DEF_EXP_CATS,incCats:DEF_INC_CATS,budgets:{...DEF_BUDGETS}};
}
function saveDB(){localStorage.setItem(SKEY,JSON.stringify(DB));}
let DB = loadDB();
if(!DB.budgets) DB.budgets={...DEF_BUDGETS};
if(!DB.budgetsByMonth) DB.budgetsByMonth={};

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calState={};
let expKType='', editExpId=null, editIncId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const S2=n=>n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fmtS=n=>'S$ '+S2(Math.abs(n));
const mk=d=>d.slice(0,7);
const mlbl=k=>{const[y,m]=k.split('-');return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'});};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const getEC=id=>DB.expCats.find(c=>c.id===id)||null;
const getIC=id=>DB.incCats.find(c=>c.id===id)||null;
const KK_ICO={needs:'🏠',wants:'✨',culture:'📚',unexpected:'⚡'};
const KK_CLR={needs:'var(--needs)',wants:'var(--wants)',culture:'var(--culture)',unexpected:'var(--unexpected)'};

function months(){
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  if(!s.size){const n=new Date();s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);}
  return[...s].sort().reverse();
}
function ensureMo(){
  const ms=months();
  if(!selMonth||!ms.includes(selMonth)){
    const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function dstr(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseDS(s){const[y,m,d]=s.split('-');return new Date(+y,+m-1,+d);}
function fmtDD(d){return d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* YTD helpers */
function ytdMonths(){
  const n=new Date(); const yr=n.getFullYear().toString();
  return months().filter(m=>m.startsWith(yr));
}
function ytdExp(){return DB.transactions.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0);}
function ytdInc(){return DB.income.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0);}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t){
  activeTab=t;
  document.querySelectorAll('.tab-item').forEach(el=>el.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('pg-'+t).classList.add('active');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--income)';fab.style.boxShadow='0 6px 20px rgba(46,125,85,.3)';}
    else{fab.style.background='var(--accent)';fab.style.boxShadow='0 6px 20px rgba(181,96,26,.35)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIncId=null;openSheet('incSheet');}
  else{editExpId=null;openSheet('expSheet');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureMo();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'—';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics'){buildAcSelectors();renderAnalytics();}
  if(activeTab==='income')    renderIncomePg();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=months(); ensureMo();
  ['mScroll','incMScroll'].forEach(id=>{
    const el=document.getElementById(id); el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureMo();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;

  document.getElementById('heroLbl').textContent=mlbl(selMonth);
  document.getElementById('incLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('heroNet');
  hn.textContent=(net<0?'−':'')+fmtS(net);
  hn.className='hero-net '+(net>=0?'pos':'neg');
  document.getElementById('heroInc').textContent=S2(totI);
  document.getElementById('heroExp').textContent=S2(totE);
  document.getElementById('heroYTD').textContent=S2(ytdInc()-ytdExp());
  document.getElementById('heroYTDExp').textContent=S2(ytdExp());

  // Kakeibo cards
  ['needs','wants','culture','unexpected'].forEach(t=>{
    const its=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;});
    const k=t.charAt(0).toUpperCase()+t.slice(1);
    document.getElementById('kk'+k).textContent=S2(its.reduce((s,i)=>s+i.amount,0));
    document.getElementById('kk'+k+'Ct').textContent=its.length+' item'+(its.length!==1?'s':'');
  });

  renderTxList('txList',txns,false);
}

/* ── Transaction list ── */
function renderTxList(cid, txns, isInc){
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    g.innerHTML=`<div class="tx-date-lbl">${d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'long'})}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml;
      if(isInc){
        const cat=getIC(tx.catId);type='income';ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active':'Passive');
        amtHtml=`<span style="color:var(--income)">+${S2(tx.amount)}</span>`;
      }else{
        const cat=getEC(tx.catId);type=cat?cat.type:'needs';
        ico=KK_ICO[type]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(type.charAt(0).toUpperCase()+type.slice(1));
        amtHtml=`−${S2(tx.amount)}`;
      }
      const did=isInc?`inc-${tx.id}`:`exp-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-item ${type}" id="${did}"
             ontouchstart="swS(event,'${did}')"
             ontouchmove="swM(event,'${did}')"
             ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-amt">${amtHtml}</div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureMo();
  document.getElementById('bvMonthChip').textContent=mlbl(selMonth);
  document.getElementById('bvMonthChip').className='mchip on';
  renderBvsaTable();
  renderBvaChart();
}

function openBudgetMonthPicker(){
  const ms=months(); const idx=ms.indexOf(selMonth);
  const next=ms[(idx+1)%ms.length];
  selMonth=next; renderAll();
}

function renderBvsaTable(){
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexC2={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  let totalBgt=0,totalAct=0;
  const tbody=document.getElementById('bvsaTbody');
  tbody.innerHTML='';

  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgtMonth[type])||0;
    const dev=act-bv;
    const pct=bv>0?(dev/bv*100):null;
    totalBgt+=bv; totalAct+=act;
    const cls=dev>0?'over':dev<0?'under':'zero';
    const devSign=dev>0?'+':'';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="bvsa-cat-name"><div class="bvsa-dot" style="background:${hexC2[type]}"></div>${labels[type]}</div></td>
      <td style="font-size:11px">${bv>0?S2(bv):'—'}</td>
      <td style="font-size:11px;color:${act>bv&&bv>0?'var(--over)':'inherit'}">${S2(act)}</td>
      <td><div class="dev-cell ${cls}">
        <span class="dev-amt">${bv>0?devSign+S2(Math.abs(dev)):'—'}</span>
        <span class="dev-pct">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });

  const totalDev=totalAct-totalBgt;
  const totalPct=totalBgt>0?(totalDev/totalBgt*100):null;
  const cls=totalDev>0?'over':totalDev<0?'under':'zero';
  const tr=document.createElement('tr');
  tr.className='bvsa-total-row';
  tr.innerHTML=`
    <td>Total</td>
    <td>${totalBgt>0?S2(totalBgt):'—'}</td>
    <td style="color:${totalDev>0?'var(--over)':'inherit'}">${S2(totalAct)}</td>
    <td><div class="dev-cell ${cls}">
      <span class="dev-amt">${totalBgt>0?(totalDev>=0?'+':'−')+S2(Math.abs(totalDev)):'—'}</span>
      <span class="dev-pct">${totalPct!==null?(totalPct>=0?'+':'')+totalPct.toFixed(2)+'%':'—'}</span>
    </div></td>`;
  tbody.appendChild(tr);
}

/* ── Budget vs Actual bar+line chart ── */
function renderBvaChart(){
  const svg=document.getElementById('bvaSvg');
  const lgnd=document.getElementById('bvaLegend');
  if(!svg||!lgnd)return;

  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'Needs',wants:'Wants',culture:'Culture',unexpected:'Unexpected'};
  const clrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});

  const actuals=types.map(t=>txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;}).reduce((s,tx)=>s+tx.amount,0));
  const budgets=types.map(t=>parseFloat(bgtMonth[t])||0);
  const maxV=Math.max(...actuals,...budgets,1);

  // Chart dimensions
  const W=320,H=160;
  const PAD={t:10,r:12,b:32,l:44};
  const iW=W-PAD.l-PAD.r, iH=H-PAD.t-PAD.b;
  const grpW=iW/types.length;
  const barW=grpW*0.55;

  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('height',H);

  let s='';
  // Y grid + labels
  [0,0.25,0.5,0.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.14)" stroke-width=".7"/>`;
    const lv=maxV*p;
    const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${parseFloat(yv)+3.5}" text-anchor="end" font-size="8" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  // X axis
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".8"/>`;

  types.forEach((t,i)=>{
    const bx=PAD.l+i*grpW+grpW/2;
    const act=actuals[i], bv=budgets[i];
    const actH=Math.max((act/maxV)*iH,act>0?2:0);
    const barX=bx-barW/2;
    const barY=PAD.t+iH-actH;
    // Bar (actual)
    s+=`<rect x="${barX.toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${actH.toFixed(1)}" rx="3" fill="${clrs[t]}" opacity=".85"/>`;
    // Actual value label on bar (if fits)
    if(actH>14) s+=`<text x="${bx.toFixed(1)}" y="${(barY+actH-4).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(barY-2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${clrs[t]}" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    // Budget line marker
    if(bv>0){
      const lineY=(PAD.t+iH-Math.max((bv/maxV)*iH,0)).toFixed(1);
      const x1=(bx-grpW*.42).toFixed(1), x2=(bx+grpW*.42).toFixed(1);
      s+=`<line x1="${x1}" y1="${lineY}" x2="${x2}" y2="${lineY}" stroke="${clrs[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${lineY}" r="2.5" fill="${clrs[t]}" opacity=".7"/>`;
    }
    // Category label
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t].slice(0,5)}</text>`;
  });

  svg.innerHTML=s;

  // Legend
  lgnd.innerHTML=`
    <div class="lc-legend-item"><div class="lc-leg-bar" style="background:var(--accent);opacity:.85"></div>Actual</div>
    <div class="lc-legend-item"><div class="lc-leg-line" style="color:var(--text3)"></div>Budget</div>
    ${types.map(t=>`<div class="lc-legend-item"><div class="lc-leg-bar" style="background:${clrs[t]};opacity:.8"></div>${labels[t]}</div>`).join('')}
  `;
}

/* Budget edit sheet — per-month */
function openBudgetEditSheet(){
  // Populate month selector
  const msel=document.getElementById('budgetMonthSel');
  const ms=months(); ensureMo();
  // Also add future months (next 3)
  const allMs=[...ms];
  const last=allMs[0]; // most recent
  const [ly,lm]=last.split('-').map(Number);
  for(let i=1;i<=3;i++){
    const nm=lm+i>12?lm+i-12:lm+i;
    const ny=lm+i>12?ly+1:ly;
    const mk2=`${ny}-${String(nm).padStart(2,'0')}`;
    if(!allMs.includes(mk2)) allMs.unshift(mk2);
  }
  msel.innerHTML=allMs.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}

function renderBudgetEditBody(monthKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[monthKey]||DB.budgets||{};
  const body=document.getElementById('budgetEditBody');
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexClrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
  body.innerHTML=types.map(t=>`
    <div class="budget-edit-row">
      <div class="budget-dot" style="background:${hexClrs[t]}"></div>
      <div class="budget-edit-label">${labels[t]}</div>
      <input class="budget-input" id="bi_${t}" type="number" inputmode="decimal" value="${existing[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}

function saveBudgets(){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const msel=document.getElementById('budgetMonthSel');
  const mKey=msel?msel.value:selMonth;
  const obj={};
  ['needs','wants','culture','unexpected'].forEach(t=>{
    obj[t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgetsByMonth[mKey]=obj;
  // Also update global fallback
  DB.budgets=obj;
  saveDB();closeSheet('budgetEditSheet');renderBudget();showToast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
let acMode='monthly'; // 'monthly' or 'accum'

function setAcMode(mode){
  acMode=mode;
  document.getElementById('acMonthly').classList.toggle('active',mode==='monthly');
  document.getElementById('acAccum').classList.toggle('active',mode==='accum');
  const toSel=document.getElementById('acToSel');
  toSel.style.display=mode==='accum'?'':'none';
  renderAnalytics();
}

function buildAcSelectors(){
  const ms=months();
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const curFrom=fromSel.value||selMonth||ms[0];
  const curTo=toSel.value||ms[0];
  fromSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curFrom?' selected':''}>${mlbl(m)}</option>`).join('');
  toSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curTo?' selected':''}>${mlbl(m)}</option>`).join('');
  fromSel.onchange=renderAnalytics;
  toSel.onchange=renderAnalytics;
}

function getAcTxns(){
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const fromM=fromSel?fromSel.value:selMonth;
  if(acMode==='monthly'){
    return {
      txns:DB.transactions.filter(t=>mk(t.date)===fromM),
      incs:DB.income.filter(t=>mk(t.date)===fromM),
      label:mlbl(fromM)
    };
  } else {
    const toM=toSel?toSel.value:fromM;
    const [f0,t0]=[fromM,toM].sort();
    const inRange=m=>m>=f0&&m<=t0;
    return {
      txns:DB.transactions.filter(t=>inRange(mk(t.date))),
      incs:DB.income.filter(t=>inRange(mk(t.date))),
      label:`${mlbl(f0)} → ${mlbl(t0)}`
    };
  }
}

function renderAnalytics(){
  buildAcSelectors();
  const {txns,incs,label}=getAcTxns();
  const totalExp=txns.reduce((s,t)=>s+t.amount,0);
  const totalInc=incs.reduce((s,i)=>s+i.amount,0);
  const net=totalInc-totalExp;
  document.getElementById('acInc').textContent=S2(totalInc);
  document.getElementById('acExp').textContent=S2(totalExp);
  const netEl=document.getElementById('acNet');
  netEl.textContent=(net<0?'−':'')+S2(Math.abs(net));
  netEl.className='ac-stat-val '+(net>=0?'pos':'neg');

  renderPieChart('expPieSvg','expPieLgnd','expPieCtr', buildExpPieData(txns), 'S$ '+S2(totalExp), 'Expenses');
  renderPieChart('incPieSvg','incPieLgnd','incPieCtr', buildIncPieData(incs), 'S$ '+S2(totalInc), 'Income');
}

function buildExpPieData(txns){
  const kk={needs:{v:0,lbl:'🏠 Needs',clr:'#4a7c6f'},wants:{v:0,lbl:'✨ Wants',clr:'#b5601a'},culture:{v:0,lbl:'📚 Culture',clr:'#7055a0'},unexpected:{v:0,lbl:'⚡ Unexpected',clr:'#a07820'}};
  txns.forEach(t=>{const c=getEC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  return Object.entries(kk).filter(([,d])=>d.v>0).map(([k,d])=>({name:d.lbl,value:d.v,color:d.clr}));
}

function buildIncPieData(incs){
  // Group by income category
  const cats={};
  const CAT_CLRS=['#2e7d55','#1e6a8a','#5e8a2e','#6e4a8a','#8a6e2e','#2e5a7d'];
  incs.forEach(i=>{
    const c=getIC(i.catId);const n=c?c.name:'Other';
    if(!cats[n])cats[n]=0; cats[n]+=i.amount;
  });
  return Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:CAT_CLRS[i%CAT_CLRS.length]}));
}

function renderPieChart(svgId, lgndId, ctrId, data, centerAmt, centerLbl){
  const svg=document.getElementById(svgId);
  const lgnd=document.getElementById(lgndId);
  const ctr=document.getElementById(ctrId);
  if(!svg||!lgnd||!ctr)return;
  svg.innerHTML='';lgnd.innerHTML='';

  ctr.innerHTML=`<div class="pie-ctr-amt">${centerAmt}</div><div class="pie-ctr-lbl">${centerLbl}</div>`;

  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    // Empty circle
    svg.innerHTML='<circle cx="60" cy="60" r="48" fill="none" stroke="rgba(139,118,90,.18)" stroke-width="12"/>';
    lgnd.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';
    return;
  }

  // SVG pie (viewBox 0 0 120 120, cx=cy=60, r=48, stroke-width=16)
  const cx=60,cy=60,r=48,sw=16;
  const circ=2*Math.PI*r;
  let offset=0;
  data.forEach(d=>{
    const pct=d.value/total;
    const dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);
    c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-offset*circ).toFixed(3));
    svg.appendChild(c);
    offset+=pct;
  });
  // White hole
  const hole=document.createElementNS('http://www.w3.org/2000/svg','circle');
  hole.setAttribute('cx',cx);hole.setAttribute('cy',cy);hole.setAttribute('r',r-sw/2-4);hole.setAttribute('fill','var(--bg-card)');
  svg.appendChild(hole);

  // Legend
  lgnd.innerHTML=data.map(d=>{
    const pct=(d.value/total*100).toFixed(1);
    return`<div class="pie-lg-row">
      <div class="pie-lg-dot" style="background:${d.color}"></div>
      <div class="pie-lg-name">${esc(d.name)}</div>
      <div class="pie-lg-pct">${pct}%</div>
      <div class="pie-lg-amt">${S2(d.value)}</div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncomePg(){
  ensureMo();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('heroIncTotal').textContent=fmtS(tot);
  document.getElementById('heroActive').textContent=S2(act);
  document.getElementById('heroPassive').textContent=S2(pas);
  document.getElementById('heroIncYTD').textContent=S2(ytdInc());
  const cats={};
  items.forEach(i=>{const c=getIC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars');
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="bar-row"><div class="bar-lbl">${esc(n)}</div><div class="bar-track"><div class="bar-fill" style="width:${(v/max*100).toFixed(1)}%;background:var(--income)"></div></div><div class="bar-val">${S2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calState[id]={year:date.getFullYear(),month:date.getMonth(),sel:date,cb};renderCal(id);}
function renderCal(id){
  const s=calState[id];if(!s)return;
  const el=document.getElementById(id);
  const {year,month,sel}=s;
  const fd=new Date(year,month,1).getDay();
  const dim=new Date(year,month+1,0).getDate();
  const today=new Date();
  const ml=new Date(year,month).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-hdr"><button class="cal-nav" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nav" onclick="calNv('${id}',1)">›</button></div><div class="cal-grid">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d empty"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===year&&today.getMonth()===month&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===year&&sel.getMonth()===month&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' today':''}${iS?' sel':''}" onclick="calPk('${id}',${year},${month},${d})">${d}</div>`;
  }
  h+='</div>';el.innerHTML=h;
}
function calNv(id,d){const s=calState[id];s.month+=d;if(s.month<0){s.month=11;s.year--;}if(s.month>11){s.month=0;s.year++;}renderCal(id);}
function calPk(id,y,m,d){const s=calState[id];s.sel=new Date(y,m,d);s.cb(s.sel);renderCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSheet')        prepExp();
  if(id==='incSheet')        prepInc();
  if(id==='catSheet')        renderCatSheet();
  if(id==='incCatSheet')     renderIncCatSheet();
  if(id==='budgetEditSheet') openBudgetEditSheet();
  if(id==='divSheet')        prepDivSheet();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  const any=document.querySelectorAll('.sheet.on').length>0;
  if(!any) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense form ── */
function prepExp(){
  const isEdit=editExpId!==null;
  document.getElementById('expSheetTtl').textContent=isEdit?'Edit Expense':'Add Expense';
  document.getElementById('expSaveBtn').textContent=isEdit?'Update Expense':'Save Expense';
  document.getElementById('expBanner').style.display=isEdit?'':'none';
  document.getElementById('expDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KK_ICO[c.type]} ${c.name}</option>`;});
  sel.onchange=()=>{const c=getEC(sel.value);if(c)autoType(c.type);};
  if(isEdit){
    const tx=DB.transactions.find(t=>t.id===editExpId);if(!tx)return;
    expDate=parseDS(tx.date);
    document.getElementById('expDateTxt').textContent=fmtDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId;autoType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDateTxt').textContent='Today — '+fmtDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));expKType='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDateTxt').textContent=fmtDD(d);});
}
function autoType(t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKType=t;}
function pickType(el,t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKType=t;}

/* ── Income form ── */
function prepInc(){
  const isEdit=editIncId!==null;
  document.getElementById('incSheetTtl').textContent=isEdit?'Edit Income':'Add Income';
  document.getElementById('incSaveBtn').textContent=isEdit?'Update Income':'Save Income';
  document.getElementById('incBanner').style.display=isEdit?'':'none';
  document.getElementById('incDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isEdit){
    const item=DB.income.find(i=>i.id===editIncId);if(!item)return;
    incDate=parseDS(item.date);
    document.getElementById('incDateTxt').textContent=fmtDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDateTxt').textContent='Today — '+fmtDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value='';document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDateTxt').textContent=fmtDD(d);});
}

/* ─ Edit tap ─ */
function editExp(id){
  const el=document.getElementById('exp-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editExpId=id;openSheet('expSheet');
}
function editInc(id){
  const el=document.getElementById('inc-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIncId=id;openSheet('incSheet');
}

/* ─ Save ─ */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  const cat=getEC(catId);const type=cat?cat.type:(expKType||'needs');
  if(editExpId){
    const i=DB.transactions.findIndex(t=>t.id===editExpId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    showToast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate));
    showToast('✓ Expense saved','ok');
  }
  saveDB();closeSheet('expSheet');renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  if(editIncId){
    const i=DB.income.findIndex(x=>x.id===editIncId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    showToast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate));
    showToast('✓ Income saved','ok');
  }
  saveDB();closeSheet('incSheet');renderAll();
}
function delExp(){showConfirm('Delete expense?','This cannot be undone.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editExpId);saveDB();closeSheet('expSheet');renderAll();showToast('Deleted','ok');});}
function delInc(){showConfirm('Delete income entry?','This cannot be undone.',()=>{DB.income=DB.income.filter(i=>i.id!==editIncId);saveDB();closeSheet('incSheet');renderAll();showToast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE-TO-DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,cx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;cx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault();cx=e.touches[0].clientX;
  const sh=sx-cx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,88)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-cx;const el=document.getElementById(id);
  if(dx>70){
    if(el)el.style.transform='translateX(-88px)';
    const realId=id.replace(/^(exp-|inc-)/,'');
    showConfirm('Delete entry?','This cannot be undone.',()=>{
      if(isInc)DB.income=DB.income.filter(i=>i.id!==realId);
      else DB.transactions=DB.transactions.filter(t=>t.id!==realId);
      saveDB();renderAll();showToast('Deleted','ok');
    },()=>{if(el)el.style.transform='';});
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showConfirm(title,text,ok,cx){
  _cfOk=ok;_cfCx=cx||null;
  document.getElementById('cfTitle').textContent=title;
  document.getElementById('cfText').textContent=text;
  document.getElementById('confirmDlg').classList.add('on');
}
function closeConfirm(){
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;
}
document.getElementById('cfOkBtn').onclick=()=>{
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfOk){_cfOk();_cfOk=null;}
};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
const hexC={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
function renderCatSheet(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${hexC[c.type]||'#888'}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chExpCT('${c.id}',this.value)">${['needs','wants','culture','unexpected'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}</select><button class="cm-del" onclick="rmExpC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="ncn" placeholder="New category…" type="text"/><select class="fselect" id="nct" style="width:110px;font-size:12px;padding:8px 28px 8px 8px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="culture">📚 Culture</option><option value="unexpected">⚡ Unexpected</option></select><button class="add-btn" onclick="addExpC()">Add</button></div>`;
  body.innerHTML=h;
}
function chExpCT(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSheet();}}
function rmExpC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSheet();renderAll();}
function addExpC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){showToast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSheet();showToast('✓ Added','ok');}

function renderIncCatSheet(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--income)':'var(--passive)';
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${clr}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type" style="color:${clr}">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chIncCT('${c.id}',this.value)"><option value="active"${c.type==='active'?' selected':''}>Active</option><option value="passive"${c.type==='passive'?' selected':''}>Passive</option></select><button class="cm-del" onclick="rmIncC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="nin" placeholder="New income category…" type="text"/><select class="fselect" id="nit" style="width:100px;font-size:12px;padding:8px 28px 8px 8px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-btn inc" onclick="addIncC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIncCT(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSheet();}}
function rmIncC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSheet();}
function addIncC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){showToast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSheet();showToast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   DIVIDEND PULL (InvestTracker integration)
═══════════════════════════════════════════════════ */
function pullDividends(){
  const sel=document.getElementById('divCatSel');
  if(sel){
    sel.innerHTML='';
    DB.incCats.filter(c=>c.type==='passive').forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
    // pre-select "Dividends" if it exists
    const divCat=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
    if(divCat)sel.value=divCat.id;
  }
  openSheet('divSheet');
}
function prepDivSheet(){
  const sel=document.getElementById('divCatSel');
  sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivFile(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{ document.getElementById('divPaste').value=ev.target.result; };
  r.readAsText(f); e.target.value='';
}
function importDividends(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCatSel').value;
  if(!raw){showToast('Paste or upload dividend data','err');return;}
  let added=0,skipped=0;
  const lines=raw.split(/\r?\n/).filter(l=>l.trim());
  lines.forEach(line=>{
    // Skip header-like lines
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/)) return;
    // Split by comma or tab
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    // Find date, ticker/desc, amount
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{
      if(!dt){const pd=parseDate(p);if(pd)dt=pd;}
      if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);
      if(!desc&&isNaN(parseFloat(p))&&!parseDate(p))desc=p;
    });
    if(!dt||!amt){skipped++;return;}
    // Avoid duplicates
    const exists=DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId);
    if(exists){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSheet');renderAll();
  showToast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   CSV / XLSX IMPORT  (FIXED: robust number parsing)
═══════════════════════════════════════════════════ */
function setImpType(t){
  impType=t;
  document.getElementById('itExp').className='itbtn'+(t==='expense'?' on-exp':'');
  document.getElementById('itInc').className='itbtn'+(t==='income'?' on-inc':'');
  updImpCatDd();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZone').classList.remove('hover');const f=e.dataTransfer.files[0];if(f)processFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)processFile(f);e.target.value='';}

function processFile(f){
  const nm=f.name.toLowerCase();
  if(nm.endsWith('.csv')){
    const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);
  } else if(nm.endsWith('.xlsx')||nm.endsWith('.xls')){
    const r=new FileReader();r.onload=ev=>parseXLSX_async(ev.target.result);r.readAsArrayBuffer(f);
  } else showToast('Upload CSV or Excel file','err');
}

/* ── Rock-solid CSV parser ── */
function parseCSV(text){
  // Normalise line endings, strip BOM
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n');
  // Find first non-empty line as header
  let hi=0; while(hi<lines.length&&!lines[hi].trim()) hi++;
  if(hi>=lines.length){showToast('Empty file','err');return;}
  stmtHdrs=csvLine(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim()) continue;
    const vals=csvLine(lines[i]);
    if(vals.every(v=>!v.trim())) continue;
    const row={};
    stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){showToast('No data rows found','err');return;}
  showMapper();
}

/* RFC-4180 compliant CSV line splitter */
function csvLine(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(inQ&&line[i+1]==='"'){cur+='"';i++;}
      else inQ=!inQ;
    } else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);
  return res.map(s=>s.replace(/^"|"$/g,''));
}

/* ── XLSX via DecompressionStream (async) ── */
async function parseXLSX_async(buf){
  showToast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const skey=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const sheet=zip[skey]||'';
    const rows=parseSheetXML(sheet,ss);
    if(!rows.length){showToast('No data in sheet','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){showToast('No data rows found','err');return;}
    showMapper();
  }catch(e){showToast('Excel parse failed — try CSV export','err');console.error(e);}
}

async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf);
  const files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true);
    const csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true);
    const exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl;
    const cd=bytes.slice(ds,ds+csz);
    if(comp===0){files[fn]=new TextDecoder().decode(cd);}
    else if(comp===8){
      try{
        if(typeof DecompressionStream!=='undefined'){
          const ds2=new DecompressionStream('deflate-raw');
          const w=ds2.writable.getWriter(),r2=ds2.readable.getReader();
          w.write(cd);w.close();
          const chunks=[];let done=false;
          while(!done){const{value,done:d}=await r2.read();if(d){done=true;}else chunks.push(value);}
          const total=chunks.reduce((s,c)=>s+c.length,0);
          const out=new Uint8Array(total);let pos=0;
          chunks.forEach(c=>{out.set(c,pos);pos+=c.length;});
          files[fn]=new TextDecoder().decode(out);
        }
      }catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}

function parseSSXML(xml){
  if(!xml)return[];
  const res=[];
  const re=/<si>([\s\S]*?)<\/si>/g;let m;
  while((m=re.exec(xml))!==null){
    // Extract all <t> text within this <si>
    const txt=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));
    res.push(txt.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));
  }
  return res;
}

function parseSheetXML(xml,ss){
  if(!xml)return[];
  const rows=[];
  const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;
  while((rm=rRe.exec(xml))!==null){
    const rowXml=rm[1];const cells=[];
    const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;
    while((cm=cRe.exec(rowXml))!==null){
      const attrs=cm[1],inner=cm[2];
      const t=(attrs.match(/\bt="([^"]+)/)||[])[1]||'';
      const v=(inner.match(/<v>([^<]*)<\/v>/)||[])[1]||'';
      const fi=(inner.match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';
      let val='';
      if(fi)val=fi;
      else if(t==='s')val=ss[parseInt(v)]||'';
      else if(t==='str')val=v;
      else val=v;  // numeric or date serial — keep as string, parseAmount handles it
      cells.push(val);
    }
    if(cells.length)rows.push(cells);
  }
  return rows;
}

/* ── Column mapper ── */
function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  // Auto-detect
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  document.getElementById('mCat').value=pick(['categ','type'])||'';
  updImpCatDd();
  renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCatDd(){
  const sel=document.getElementById('impDefCat');sel.innerHTML='';
  (impType==='income'?DB.incCats:DB.expCats).forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
}
function colVal(row,selId){
  const idx=parseInt(document.getElementById(selId).value);
  if(isNaN(idx))return'';
  return String(Object.values(row)[idx]||'').trim();
}

/* ── FIXED: parseAmount — handles all bank statement formats ── */
function parseAmount(s){
  if(s===null||s===undefined)return 0;
  let str=String(s).trim();
  if(!str||str==='—'||str==='-'||str.toLowerCase()==='nil')return 0;
  // Handle parentheses for negative: (123.45) → -123.45
  const neg=str.startsWith('(')||str.startsWith('-');
  // Strip everything except digits, dot, comma
  str=str.replace(/[^0-9.,]/g,'');
  if(!str)return 0;
  // Handle comma as thousands separator (1,234.56) vs decimal (1.234,56)
  const lastComma=str.lastIndexOf(','),lastDot=str.lastIndexOf('.');
  if(lastComma>lastDot){
    // European format: 1.234,56 — comma is decimal
    str=str.replace(/\./g,'').replace(',','.');
  } else {
    // Standard: 1,234.56 — comma is thousands
    str=str.replace(/,/g,'');
  }
  const n=parseFloat(str);
  return isNaN(n)?0:(neg?-Math.abs(n):n);
}

/* ── FIXED: parseDate — handles all common SG bank formats ── */
function parseDate(s){
  if(!s)return null;
  let str=String(s).trim().replace(/^"|"$/g,'');
  if(!str)return null;
  // Already ISO
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD/MM/YYYY or DD-MM-YYYY
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{
    const[,a,b,y]=m;const yr=y.length===2?'20'+y:y;
    // SG/UK: DD/MM
    return`${yr}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;
  }}
  // YYYY/MM/DD
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD MMM YYYY or DD MMM YY
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{
    const mo3=m[2].toLowerCase().slice(0,3);
    const yr=m[3].length===2?'20'+m[3]:m[3];
    return`${yr}-${mo[mo3]||'01'}-${m[1].padStart(2,'0')}`;
  }}
  // MMM DD YYYY
  if((m=str.match(/^([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})$/))){{
    const yr=m[3];
    return`${yr}-${mo[m[1].toLowerCase()]||'01'}-${m[2].padStart(2,'0')}`;
  }}
  // Excel date serial (numeric)
  const serial=parseFloat(str);
  if(!isNaN(serial)&&serial>1000&&serial<100000){
    // Excel epoch is 1900-01-01 (serial 1), but has leap-year bug so offset by 25569 for Unix epoch
    const d=new Date((serial-25569)*86400*1000);
    if(!isNaN(d.getTime()))return dstr(d);
  }
  // Native parse fallback
  const nd=new Date(str);
  if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}

function renderPreview(){
  const pvBox=document.getElementById('prevBox'); pvBox.className='prev-box on';
  const pv=document.getElementById('prevRows');
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(row=>{
    const a=parseAmount(colVal(row,'mAmt')),d=parseDate(colVal(row,'mDate'));
    if(d&&a!==0)valid++,total+=Math.abs(a); else skipped++;
  });
  document.getElementById('prevCt').textContent=`(${valid} valid / ${parsedRows.length} total)`;
  document.getElementById('statR').textContent=valid;
  document.getElementById('statT').textContent=S2(total);
  document.getElementById('statD').textContent=skipped;
  const sample=parsedRows.slice(0,5);
  pv.innerHTML=sample.map(row=>{
    const d=parseDate(colVal(row,'mDate'))||'?';
    const desc=colVal(row,'mDesc')||'—';
    const a=parseAmount(colVal(row,'mAmt'));
    return`<div class="prev-row"><div class="prev-dt">${d}</div><div class="prev-desc" title="${esc(desc)}">${esc(desc)}</div><div class="prev-amt ${impType==='income'?'inc-a':'exp-a'}">${impType==='income'?'+':'−'}${S2(Math.abs(a))}</div></div>`;
  }).join('');
}

/* ── Keyword-based auto-category ── */
const EXP_KW=[
  [/grab|gojek|taxi|mrt|bus|ez.link|comfortdelgro|transport/i,'Transport'],
  [/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart|shop.n.save/i,'Groceries'],
  [/restaurant|cafe|café|kopi|hawker|food|mcdonald|kfc|subway|starbucks|din.tai|din tai|dining/i,'Dining Out'],
  [/netflix|spotify|steam|cinema|shaw|cathay|movie|entertainment|game/i,'Entertainment'],
  [/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|doctor|dental/i,'Medical'],
  [/insurance|prudential|aia|great.eastern|aviva|manulife|tokio/i,'Insurance'],
  [/book|course|education|udemy|coursera|skillsfuture|training/i,'Books & Edu'],
  [/gym|fitness|yoga|spa|wellness|massage/i,'Gym / Wellness'],
  [/iras|tax/i,'Tax'],
  [/repair|renovation|plumb|electrician/i,'Repairs'],
];
const INC_KW=[
  [/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],
  [/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],
  [/bonus/i,'Bonus'],[/freelance|consulting/i,'Freelance'],
];

function doImport(){
  const defCatId=document.getElementById('impDefCat').value;
  let added=0,skipped=0;
  parsedRows.forEach(row=>{
    const dt=parseDate(colVal(row,'mDate'));
    const amt=parseAmount(colVal(row,'mAmt'));
    const desc=colVal(row,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCatId;
    if(impType==='expense'){
      for(const[re,name] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getEC(catId);
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'needs',note:desc});
    }else{
      for(const[re,name] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getIC(catId);
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'active',note:desc});
    }
    added++;
  });
  saveDB();closeSheet('importSheet');renderAll();
  showToast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];
  document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   EXPORT / RESTORE
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();
  URL.revokeObjectURL(u);showToast('✓ Exported','ok');
}
function importBackupPrompt(){document.getElementById('backupIn').click();}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);if(d.transactions){DB=d;if(!DB.budgets)DB.budgets={...DEF_BUDGETS};saveDB();renderAll();showToast('✓ Restored','ok');}else showToast('Invalid file','err');}
    catch{showToast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let tt;
function showToast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   MISC
═══════════════════════════════════════════════════ */
function goToday(){
  const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  if(months().includes(cur)){selMonth=cur;renderAll();}
}

window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal-pop')&&!e.target.closest('.date-btn'))
    document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<link rel="manifest" href="manifest.json"/>
<link rel="apple-touch-icon" href="icon-192.png"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
/* ══════════════════════════════════════
   DESIGN TOKENS — CHAMPAGNE EARTHY THEME
══════════════════════════════════════ */
:root{
  /* Backgrounds — warm champagne */
  --bg:        #f5efe6;
  --bg2:       #ede5d8;
  --bg3:       #e3d9c8;
  --bg4:       #d4c8b4;
  --bg-card:   #faf6f0;
  --bg-deep:   #c8b99a;

/* Borders */
–border:    rgba(139,118,90,0.18);
–border2:   rgba(139,118,90,0.32);

/* Text */
–text:      #2d2417;
–text2:     #6b5a44;
–text3:     #9c8a73;
–text-inv:  #faf6f0;

/* Kakeibo accent palette */
–needs:     #4a7c6f;   /* teal-green */
–needs-bg:  rgba(74,124,111,0.10);
–wants:     #b5601a;   /* burnt sienna */
–wants-bg:  rgba(181,96,26,0.10);
–culture:   #7055a0;   /* muted purple */
–culture-bg:rgba(112,85,160,0.10);
–unexpected:#a07820;   /* amber-gold */
–unexpected-bg:rgba(160,120,32,0.10);

/* Income */
–income:    #2e7d55;
–income-bg: rgba(46,125,85,0.10);
–passive:   #1e6a8a;
–passive-bg:rgba(30,106,138,0.10);

/* Semantic */
–positive:  #2e7d55;
–negative:  #b03a2e;
–accent:    #b5601a;
–gold:      #a07820;

/* Budget deviation */
–over:      #b03a2e;
–over-bg:   rgba(176,58,46,0.08);
–under:     #2e7d55;
–under-bg:  rgba(46,125,85,0.08);

/* Layout */
–radius:    14px;
–radius-sm: 9px;
–tab-h:     58px;
–header-h:  62px;
–safe-top:  env(safe-area-inset-top,0px);
–safe-bot:  env(safe-area-inset-bottom,0px);

/* Typography */
–font-serif: ‘Lora’, Georgia, serif;
–font-sans:  ‘IBM Plex Sans’, ‘Helvetica Neue’, sans-serif;
–font-mono:  ‘IBM Plex Mono’, ‘Courier New’, monospace;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{height:100%}
body{
font-family:var(–font-sans);
background:var(–bg);
color:var(–text);
height:100%;
overflow:hidden;
-webkit-font-smoothing:antialiased;
-webkit-tap-highlight-color:transparent;
user-select:none;
font-size:14px;
line-height:1.5;
}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(–bg4);border-radius:3px}

/* ══════════════════════════════════════
SHELL
══════════════════════════════════════ */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}

.header{
flex-shrink:0;
height:calc(var(–header-h) + var(–safe-top));
padding-top:var(–safe-top);
background:var(–bg);
border-bottom:1px solid var(–border2);
display:flex;align-items:flex-end;
padding-bottom:12px;padding-inline:20px;gap:10px;
z-index:50;position:relative;
}
.header-title{
font-family:var(–font-serif);
font-size:21px;font-weight:700;
letter-spacing:-.3px;flex:1;
color:var(–text);
}
.header-title em{color:var(–accent);font-style:italic}
.header-pill{
font-family:var(–font-mono);font-size:11px;
color:var(–text2);background:var(–bg3);
border:1px solid var(–border2);border-radius:20px;
padding:4px 11px;cursor:pointer;transition:all .2s;
}
.header-pill:active{transform:scale(.96)}

.content-area{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}

.tab-bar{
flex-shrink:0;
height:calc(var(–tab-h) + var(–safe-bot));
padding-bottom:var(–safe-bot);
background:var(–bg-card);
border-top:1.5px solid var(–border2);
display:flex;align-items:stretch;z-index:50;
}
.tab-item{
flex:1;display:flex;flex-direction:column;
align-items:center;justify-content:center;gap:3px;
cursor:pointer;padding-top:7px;
transition:all .2s;-webkit-tap-highlight-color:transparent;
}
.tab-item:active{transform:scale(.9)}
.tab-icon{font-size:19px;transition:transform .2s}
.tab-item.active .tab-icon{transform:scale(1.12)}
.tab-label{font-size:10px;font-weight:600;color:var(–text3);letter-spacing:.6px;text-transform:uppercase;font-family:var(–font-sans)}
.tab-item.active .tab-label{color:var(–accent)}

/* ══════════════════════════════════════
PAGES
══════════════════════════════════════ */
.page{display:none;animation:pgIn .22s ease;padding-bottom:24px}
.page.active{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}

/* ══════════════════════════════════════
COMMON LAYOUT PIECES
══════════════════════════════════════ */
.sec{padding:14px 16px 0}
.sec-title{
font-family:var(–font-serif);font-size:12px;font-weight:600;
color:var(–text3);letter-spacing:1.8px;text-transform:uppercase;
margin-bottom:10px;padding-left:2px;
}
.card{
background:var(–bg-card);
border:1px solid var(–border);
border-radius:var(–radius);
overflow:hidden;
}

/* ── Hero ── */
.hero{
margin:14px 16px 10px;
background:var(–text);
border-radius:18px;
padding:22px 20px 18px;
position:relative;overflow:hidden;
}
.hero::after{
content:’’;position:absolute;
top:-40px;right:-30px;
width:140px;height:140px;
border-radius:50%;
background:rgba(255,255,255,.04);
pointer-events:none;
}
.hero-eyebrow{
font-family:var(–font-mono);font-size:10px;
color:rgba(255,255,255,.5);letter-spacing:2px;
text-transform:uppercase;margin-bottom:6px;
}
.hero-net{
font-family:var(–font-serif);font-size:40px;font-weight:700;
letter-spacing:-1.5px;line-height:1;color:#fff;
transition:color .3s;
}
.hero-net.pos{color:#7ee8a8}
.hero-net.neg{color:#f09090}
.hero-row{display:flex;gap:20px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}
.hero-item{}
.hero-item-lbl{font-size:10px;color:rgba(255,255,255,.45);letter-spacing:.8px;text-transform:uppercase;margin-bottom:3px;font-family:var(–font-sans)}
.hero-item-val{font-family:var(–font-mono);font-size:13px;font-weight:500;color:#fff}
.hero-item-val.g{color:#7ee8a8}
.hero-item-val.r{color:#f09090}
.hero-item-val.b{color:#90c8f0}

/* ── Month scroller ── */
.month-scroll{display:flex;gap:7px;padding:4px 16px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.month-scroll::-webkit-scrollbar{display:none}
.mchip{
flex-shrink:0;padding:6px 13px;border-radius:18px;
font-size:12px;font-weight:500;white-space:nowrap;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);cursor:pointer;transition:all .16s;
font-family:var(–font-sans);
}
.mchip.on{background:var(–accent);border-color:var(–accent);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── Kakeibo summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 16px;margin-top:2px}
.kk-card{
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:13px 12px;
position:relative;overflow:hidden;
}
.kk-card::before{
content:’’;position:absolute;left:0;top:0;bottom:0;
width:3px;border-radius:0 2px 2px 0;
}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.culture::before{background:var(–culture)}
.kk-card.unexpected::before{background:var(–unexpected)}
.kk-lbl{font-size:10px;color:var(–text3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px;font-family:var(–font-sans)}
.kk-amt{font-family:var(–font-mono);font-size:17px;font-weight:500;color:var(–text)}
.kk-sub{font-size:10px;color:var(–text3);margin-top:2px;font-family:var(–font-sans)}

/* ── Transaction list ── */
.tx-wrap{position:relative;border-radius:var(–radius-sm);margin-bottom:6px;overflow:hidden}
.tx-del-bg{
position:absolute;right:0;top:0;bottom:0;width:80px;
background:rgba(176,58,46,.15);
display:flex;align-items:center;justify-content:center;
color:var(–negative);font-size:18px;
border-radius:0 var(–radius-sm) var(–radius-sm) 0;
}
.tx-item{
display:flex;align-items:center;gap:11px;
padding:11px 13px;
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);cursor:pointer;
position:relative;overflow:hidden;
transition:border-color .15s;will-change:transform;
}
.tx-item::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-item.needs::before{background:var(–needs)}
.tx-item.wants::before{background:var(–wants)}
.tx-item.culture::before{background:var(–culture)}
.tx-item.unexpected::before{background:var(–unexpected)}
.tx-item.income::before{background:var(–income)}
.tx-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.tx-item.needs .tx-ico{background:var(–needs-bg)}
.tx-item.wants .tx-ico{background:var(–wants-bg)}
.tx-item.culture .tx-ico{background:var(–culture-bg)}
.tx-item.unexpected .tx-ico{background:var(–unexpected-bg)}
.tx-item.income .tx-ico{background:var(–income-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–text)}
.tx-sub{font-size:11px;color:var(–text3);margin-top:1px}
.tx-amt{font-family:var(–font-mono);font-size:14px;font-weight:500;flex-shrink:0;color:var(–text)}
.tx-item.income .tx-amt{color:var(–income)}
.tx-date-lbl{
font-size:11px;color:var(–text3);letter-spacing:.7px;
padding:11px 4px 5px;font-family:var(–font-mono);
}

/* ── FAB ── */
.fab{
position:fixed;
bottom:calc(var(–tab-h) + var(–safe-bot) + 14px);
right:calc(50% - 215px + 14px);
width:54px;height:54px;border-radius:16px;
background:var(–accent);border:none;color:#fff;
font-size:22px;cursor:pointer;
box-shadow:0 6px 20px rgba(181,96,26,.35);
display:flex;align-items:center;justify-content:center;
transition:all .2s;z-index:100;
}
.fab:active{transform:scale(.91)}

/* ══════════════════════════════════════
BUDGET VS ACTUAL TABLE
══════════════════════════════════════ */
.bvsa-table{width:100%;border-collapse:collapse;font-size:11.5px;table-layout:fixed}
.bvsa-table th{
padding:7px 6px;color:var(–text3);font-weight:600;
font-family:var(–font-sans);font-size:9.5px;letter-spacing:.5px;
text-transform:uppercase;border-bottom:1.5px solid var(–border2);
text-align:right;background:var(–bg2);white-space:nowrap;overflow:hidden;
}
.bvsa-table th:first-child{text-align:left}
.bvsa-table th:nth-child(1){width:28%}
.bvsa-table th:nth-child(2){width:18%}
.bvsa-table th:nth-child(3){width:18%}
.bvsa-table th:nth-child(4){width:36%}
.bvsa-table td{
padding:8px 6px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11px;
text-align:right;vertical-align:middle;
}
.bvsa-table td:first-child{text-align:left}
.bvsa-table tr:last-child td{border-bottom:none}
.bvsa-cat-name{
font-family:var(–font-sans);font-size:12px;font-weight:500;
display:flex;align-items:center;gap:5px;white-space:nowrap;
}
.bvsa-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.bvsa-over{color:var(–over)}
.bvsa-under{color:var(–under)}
/* Dev cell: two lines - amount on top, % below */
.dev-cell{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dev-amt{font-size:11px;font-weight:600;font-family:var(–font-mono);white-space:nowrap}
.dev-pct{font-size:10px;font-family:var(–font-mono);opacity:.8;white-space:nowrap}
.dev-cell.over .dev-amt,.dev-cell.over .dev-pct{color:var(–over)}
.dev-cell.under .dev-amt,.dev-cell.under .dev-pct{color:var(–under)}
.dev-cell.zero .dev-amt,.dev-cell.zero .dev-pct{color:var(–text3)}
.bvsa-total-row td{
font-weight:700;border-top:1.5px solid var(–border2);
background:var(–bg2);font-family:var(–font-mono);font-size:11px;
border-bottom:none;
}

/* ── Budget edit ── */
.budget-edit-row{
display:flex;align-items:center;gap:10px;
padding:10px 0;border-bottom:1px solid var(–border);
}
.budget-edit-row:last-of-type{border-bottom:none}
.budget-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.budget-edit-label{flex:1;font-size:13px;font-weight:500;color:var(–text)}
.budget-input{
width:100px;background:var(–bg3);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:8px 10px;outline:none;text-align:right;
user-select:text;-webkit-user-select:text;
}
.budget-input:focus{border-color:var(–accent)}

/* ══════════════════════════════════════
LINE CHART — 6-MONTH TREND
══════════════════════════════════════ */
.line-chart-wrap{padding:4px 0 8px;overflow:hidden}
.line-chart-svg{width:100%;display:block}
.line-chart-legend{
display:flex;gap:14px;padding:4px 4px 0;flex-wrap:wrap;
}
.lc-legend-item{
display:flex;align-items:center;gap:5px;
font-size:11px;color:var(–text2);font-family:var(–font-sans);
}
.lc-legend-dot{width:10px;height:3px;border-radius:2px;flex-shrink:0}

/* ══════════════════════════════════════
NET POSITION + YTD TABLE
══════════════════════════════════════ */
.net-tbl{width:100%;border-collapse:collapse;font-size:12px}
.net-tbl th{
padding:7px 9px;color:var(–text3);font-size:10px;
font-weight:600;letter-spacing:.5px;text-transform:uppercase;
border-bottom:1.5px solid var(–border2);text-align:right;
font-family:var(–font-sans);background:var(–bg2);
}
.net-tbl th:first-child{text-align:left}
.net-tbl td{
padding:9px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11.5px;text-align:right;
}
.net-tbl td:first-child{text-align:left;font-family:var(–font-sans);font-size:12px;font-weight:500}
.net-tbl tr:last-child td{border-bottom:none}
.net-tbl .on-row td{font-weight:700;background:rgba(181,96,26,.05)}
.pos{color:var(–positive)}
.neg{color:var(–negative)}

/* ── Analytics bar ── */
.bar-row{display:flex;align-items:center;gap:9px;margin-bottom:7px}
.bar-lbl{font-size:11.5px;width:95px;flex-shrink:0;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar-track{flex:1;height:7px;background:var(–bg3);border-radius:4px;overflow:hidden}
.bar-fill{height:100%;border-radius:4px;transition:width .5s cubic-bezier(.34,1.56,.64,1)}
.bar-val{font-family:var(–font-mono);font-size:11px;color:var(–text2);width:60px;text-align:right;flex-shrink:0}

/* ── Donut ── */
.donut-wrap{flex-shrink:0;position:relative;width:90px;height:90px}
.donut-wrap svg{width:90px;height:90px}
.donut-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.donut-ctr-val{font-family:var(–font-mono);font-size:12px;font-weight:500;color:var(–text)}
.donut-section{display:flex;align-items:center;gap:14px;padding:10px 0}
.donut-legend{flex:1;display:flex;flex-direction:column;gap:5px}
.lg-row{display:flex;align-items:center;gap:7px;font-size:11.5px}
.lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.lg-lbl{flex:1;color:var(–text2)}
.lg-pct{font-family:var(–font-mono);font-size:11px;color:var(–text3)}

/* ══════════════════════════════════════
BOTTOM SHEET
══════════════════════════════════════ */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .28s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{
position:fixed;bottom:0;left:50%;
transform:translateX(-50%) translateY(100%);
width:100%;max-width:430px;
background:var(–bg-card);
border-radius:22px 22px 0 0;
border:1px solid var(–border2);border-bottom:none;
z-index:201;
transition:transform .32s cubic-bezier(.32,.72,0,1);
max-height:93vh;display:flex;flex-direction:column;
padding-bottom:var(–safe-bot);
}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sheet-handle{width:34px;height:4px;background:var(–bg4);border-radius:2px;margin:11px auto 0;flex-shrink:0}
.sheet-hdr{
padding:15px 18px 11px;display:flex;align-items:center;
justify-content:space-between;flex-shrink:0;
border-bottom:1px solid var(–border);
}
.sheet-ttl{font-family:var(–font-serif);font-size:17px;font-weight:700;color:var(–text)}
.sheet-x{
width:27px;height:27px;border-radius:50%;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);font-size:13px;cursor:pointer;
display:flex;align-items:center;justify-content:center;
transition:all .18s;
}
.sheet-x:active{transform:scale(.88)}
.sheet-body{flex:1;overflow-y:auto;padding:15px 18px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:15px}
.flbl{
font-size:10.5px;color:var(–text3);letter-spacing:1px;
text-transform:uppercase;margin-bottom:6px;display:block;
font-family:var(–font-mono);
}
.finput,.fselect{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-sans);font-size:15px;
padding:11px 13px;outline:none;
-webkit-appearance:none;appearance:none;
transition:border-color .2s;
user-select:text;-webkit-user-select:text;
}
.finput:focus,.fselect:focus{border-color:var(–accent)}
.finput::placeholder{color:var(–text3)}
.fselect{
cursor:pointer;
background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘11’ height=‘7’%3E%3Cpath d=‘M1 1l4.5 4.5L10 1’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);
background-repeat:no-repeat;background-position:right 12px center;
padding-right:32px;
}
.famt-wrap{
display:flex;align-items:center;
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);overflow:hidden;
transition:border-color .2s;
}
.famt-wrap:focus-within{border-color:var(–accent)}
.famt-cur{padding:11px 8px 11px 13px;font-family:var(–font-mono);font-size:14px;color:var(–text3);flex-shrink:0}
.famt-inp{
flex:1;background:none;border:none;color:var(–text);
font-family:var(–font-mono);font-size:19px;font-weight:500;
padding:9px 13px 9px 0;outline:none;
letter-spacing:-.5px;user-select:text;-webkit-user-select:text;
}
.famt-inp::placeholder{color:var(–text3);font-size:19px}

/* ── Type pills ── */
.type-pills{display:flex;gap:7px;flex-wrap:wrap}
.tpill{
padding:7px 13px;border-radius:18px;font-size:12.5px;font-weight:500;
border:1.5px solid;cursor:pointer;transition:all .16s;
display:flex;align-items:center;gap:4px;font-family:var(–font-sans);
}
.tpill:active{transform:scale(.94)}
.tpill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.tpill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.tpill[data-t=“culture”]{border-color:var(–culture);color:var(–culture)}
.tpill[data-t=“unexpected”]{border-color:var(–unexpected);color:var(–unexpected)}
.tpill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.tpill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.tpill.on[data-t=“culture”]{background:var(–culture);color:#fff}
.tpill.on[data-t=“unexpected”]{background:var(–unexpected);color:#fff}

/* ── Calendar ── */
.date-btn{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:11px 13px;cursor:pointer;text-align:left;
display:flex;align-items:center;gap:9px;transition:border-color .2s;
}
.date-btn:active{border-color:var(–accent)}
.cal-pop{
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius);padding:12px 10px;margin-top:7px;display:none;
width:100%;
}
.cal-pop.on{display:block}
.cal-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-nav{
width:30px;height:30px;border-radius:7px;background:var(–bg3);
border:1px solid var(–border);color:var(–text);font-size:15px;
cursor:pointer;display:flex;align-items:center;justify-content:center;
transition:all .13s;
}
.cal-nav:active{transform:scale(.88)}
.cal-my{font-family:var(–font-serif);font-size:15px;font-weight:700;color:var(–text)}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:32px;gap:2px}
.cal-dn{text-align:center;font-size:9px;color:var(–text3);letter-spacing:.3px;height:22px;display:flex;align-items:center;justify-content:center;font-family:var(–font-mono)}
.cal-d{
width:100%;height:32px;display:flex;align-items:center;justify-content:center;
font-size:12px;border-radius:6px;cursor:pointer;
transition:all .13s;color:var(–text);line-height:1;
}
.cal-d:not(.empty):hover{background:var(–bg3)}
.cal-d.today{color:var(–accent);font-weight:700}
.cal-d.sel{background:var(–accent);color:#fff;font-weight:700}
.cal-d.empty{pointer-events:none}
.cal-d:active:not(.empty){transform:scale(.88)}

/* ── Buttons ── */
.btn{
width:100%;padding:14px;border-radius:var(–radius-sm);
background:var(–accent);border:none;color:#fff;
font-family:var(–font-sans);font-size:15px;font-weight:600;
cursor:pointer;transition:all .18s;margin-top:4px;
}
.btn:active{transform:scale(.97);opacity:.92}
.btn.inc{background:var(–income);color:#fff}
.btn.danger{
background:rgba(176,58,46,.1);color:var(–negative);
border:1px solid rgba(176,58,46,.25);margin-top:9px;
}
.edit-banner{
background:rgba(181,96,26,.08);border:1px solid rgba(181,96,26,.2);
border-radius:var(–radius-sm);padding:8px 11px;margin-bottom:12px;
font-size:12px;color:var(–accent);display:flex;align-items:center;gap:7px;
}

/* ── Category manage ── */
.cm-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–border)}
.cm-row:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-name{font-size:13px;font-weight:500;color:var(–text)}
.cm-type{font-size:10.5px;color:var(–text3);margin-top:1px}
.cm-del{width:27px;height:27px;border-radius:7px;background:rgba(176,58,46,.1);border:none;color:var(–negative);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s}
.cm-del:active{transform:scale(.88)}
.add-row{display:flex;gap:7px;margin-top:13px;padding-top:13px;border-top:1px solid var(–border)}
.add-inp{flex:1;background:var(–bg2);border:1px solid var(–border2);border-radius:var(–radius-sm);color:var(–text);font-family:var(–font-sans);font-size:13.5px;padding:9px 11px;outline:none;user-select:text;-webkit-user-select:text}
.add-inp:focus{border-color:var(–accent)}
.add-btn{padding:9px 13px;background:var(–accent);border:none;border-radius:var(–radius-sm);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .18s}
.add-btn:active{transform:scale(.94)}
.add-btn.inc{background:var(–income)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:13px;padding:13px 15px;cursor:pointer;border-bottom:1px solid var(–border);transition:background .13s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.si-text{flex:1}
.si-title{font-size:13.5px;font-weight:500;color:var(–text)}
.si-sub{font-size:11.5px;color:var(–text3);margin-top:1px}
.si-arr{color:var(–text3);font-size:14px}

/* ── Toast ── */
.toast{
position:fixed;
top:calc(var(–header-h) + var(–safe-top) + 8px);
left:50%;transform:translateX(-50%) translateY(-18px);
background:var(–text);border:none;border-radius:18px;
padding:9px 18px;font-size:12.5px;font-weight:500;
z-index:400;opacity:0;transition:all .28s;
pointer-events:none;white-space:nowrap;max-width:88vw;
color:var(–text-inv);
}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–positive)}
.toast.err{background:var(–negative)}
.toast.inf{background:var(–gold)}

/* ── Confirm dialog ── */
.confirm{position:fixed;inset:0;z-index:500;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .22s}
.confirm.on{pointer-events:all;opacity:1}
.confirm-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.confirm-box{
position:relative;background:var(–bg-card);
border:1px solid var(–border2);border-radius:20px 20px 0 0;
width:100%;max-width:430px;
padding:22px 18px calc(18px + var(–safe-bot));
transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,0,1);
}
.confirm.on .confirm-box{transform:translateY(0)}
.confirm-title{font-family:var(–font-serif);font-size:16px;font-weight:700;color:var(–text);margin-bottom:6px}
.confirm-text{font-size:13px;color:var(–text2);line-height:1.5;margin-bottom:18px}
.confirm-acts{display:flex;gap:9px}
.cbn{flex:1;padding:13px;border-radius:var(–radius-sm);border:none;font-size:13.5px;font-weight:600;cursor:pointer;font-family:var(–font-sans);transition:all .18s}
.cbn:active{transform:scale(.96)}
.cbn-cancel{background:var(–bg3);color:var(–text2)}
.cbn-del{background:rgba(176,58,46,.1);color:var(–negative);border:1px solid rgba(176,58,46,.25)}

/* ── Import ── */
.import-toggle{display:flex;gap:7px;margin-bottom:13px}
.itbtn{flex:1;padding:9px;border-radius:var(–radius-sm);border:1.5px solid var(–border2);background:none;color:var(–text2);font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;font-family:var(–font-sans)}
.itbtn.on-exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itbtn.on-inc{border-color:var(–income);color:var(–income);background:var(–income-bg)}
.upload-zone{
border:2px dashed var(–border2);border-radius:var(–radius);
padding:26px 16px;text-align:center;cursor:pointer;
transition:all .18s;margin-bottom:13px;
}
.upload-zone:active,.upload-zone.hover{border-color:var(–accent);background:rgba(181,96,26,.04)}
.uz-ico{font-size:28px;margin-bottom:8px}
.uz-txt{font-size:13.5px;color:var(–text2);line-height:1.5}
.uz-sub{font-size:11px;color:var(–text3);margin-top:5px}
.col-map-row{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.cml{font-size:12px;color:var(–text2);width:85px;flex-shrink:0}
.csel{
flex:1;background:var(–bg2);border:1px solid var(–border2);
border-radius:8px;color:var(–text);font-size:12.5px;
padding:6px 9px;outline:none;-webkit-appearance:none;appearance:none;
user-select:text;-webkit-user-select:text;
}
.csel:focus{border-color:var(–accent)}
.prev-box{
background:var(–bg2);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:11px 13px;
margin-bottom:11px;display:none;
}
.prev-box.on{display:block}
.prev-title{font-size:11px;font-weight:600;margin-bottom:7px;color:var(–text2);letter-spacing:.5px;text-transform:uppercase;font-family:var(–font-sans)}
.prev-row{display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px solid var(–border);font-size:11.5px}
.prev-row:last-child{border-bottom:none}
.prev-dt{font-family:var(–font-mono);color:var(–text3);flex-shrink:0;width:75px;font-size:11px}
.prev-desc{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(–text)}
.prev-amt{font-family:var(–font-mono);font-weight:500;flex-shrink:0}
.prev-amt.exp-a{color:var(–wants)}
.prev-amt.inc-a{color:var(–income)}
.prev-stats{display:flex;gap:14px;margin-top:9px;padding-top:9px;border-top:1px solid var(–border)}
.pstat{flex:1;text-align:center}
.pstat-v{font-family:var(–font-mono);font-size:15px;font-weight:600;color:var(–text)}
.pstat-l{font-size:10px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}

/* Empty state */
.empty{text-align:center;padding:44px 18px;color:var(–text3)}
.empty-ico{font-size:36px;margin-bottom:10px}
.empty-txt{font-size:13.5px;line-height:1.5}

/* ── Analytics controls ── */
.analytics-ctrl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ac-toggle{display:flex;background:var(–bg3);border:1px solid var(–border);border-radius:8px;padding:2px;gap:2px}
.ac-btn{padding:6px 12px;border-radius:6px;border:none;background:none;color:var(–text2);font-size:12px;font-weight:500;cursor:pointer;font-family:var(–font-sans);transition:all .18s;white-space:nowrap}
.ac-btn.active{background:var(–bg-card);color:var(–text);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.ac-stat-card{background:var(–bg-card);border:1px solid var(–border);border-radius:var(–radius-sm);padding:10px 8px;text-align:center}
.ac-stat-lbl{font-size:9.5px;color:var(–text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px;font-family:var(–font-sans)}
.ac-stat-val{font-family:var(–font-mono);font-size:13px;font-weight:600;color:var(–text)}
.ac-stat-val.pos{color:var(–positive)}
.ac-stat-val.neg{color:var(–negative)}

/* ── Pie chart ── */
.pie-section{display:flex;align-items:center;gap:14px}
.pie-wrap{position:relative;flex-shrink:0;width:120px;height:120px}
.pie-ctr{
position:absolute;inset:0;display:flex;flex-direction:column;
align-items:center;justify-content:center;pointer-events:none;
text-align:center;padding:24px;
}
.pie-ctr-amt{font-family:var(–font-mono);font-size:11px;font-weight:600;color:var(–text);line-height:1.3}
.pie-ctr-lbl{font-size:9px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}
.pie-legend{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.pie-lg-row{display:flex;align-items:center;gap:6px;font-size:11px;min-width:0}
.pie-lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.pie-lg-name{flex:1;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
.pie-lg-pct{font-family:var(–font-mono);font-size:10.5px;color:var(–text3);flex-shrink:0}
.pie-lg-amt{font-family:var(–font-mono);font-size:10px;color:var(–text3);flex-shrink:0;margin-left:2px}

/* ── BVA bar+line chart ── */
.lc-legend-wrap{display:flex;gap:12px;padding:6px 2px 0;flex-wrap:wrap}
.lc-legend-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–text2);font-family:var(–font-sans)}
.lc-leg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.lc-leg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}
</style>

</head>
<body>
<div id="app">

  <!-- HEADER -->

  <div class="header">
    <div class="header-title">家計簿 <em>Kakeibo</em></div>
    <div class="header-pill" id="hdrPill" onclick="goToday()">●</div>
  </div>

  <!-- CONTENT -->

  <div class="content-area" id="contentArea">

```
<!-- ══ PAGE: JOURNAL ══ -->
<div class="page active" id="pg-journal">
  <!-- Hero net position -->
  <div class="hero" id="heroCard">
    <div class="hero-eyebrow">Net Position · <span id="heroLbl">—</span></div>
    <div class="hero-net" id="heroNet">S$ 0.00</div>
    <div class="hero-row">
      <div class="hero-item"><div class="hero-item-lbl">Income</div><div class="hero-item-val g" id="heroInc">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Expenses</div><div class="hero-item-val r" id="heroExp">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Net</div><div class="hero-item-val b" id="heroYTD">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Exp</div><div class="hero-item-val r" id="heroYTDExp">0.00</div></div>
    </div>
  </div>

  <div class="month-scroll" id="mScroll"></div>

  <!-- Kakeibo cards -->
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Kakeibo Breakdown</div>
    <div class="kk-grid">
      <div class="kk-card needs"><div class="kk-lbl">🏠 Needs</div><div class="kk-amt" id="kkNeeds">0.00</div><div class="kk-sub" id="kkNeedsCt">0 items</div></div>
      <div class="kk-card wants"><div class="kk-lbl">✨ Wants</div><div class="kk-amt" id="kkWants">0.00</div><div class="kk-sub" id="kkWantsCt">0 items</div></div>
      <div class="kk-card culture"><div class="kk-lbl">📚 Culture</div><div class="kk-amt" id="kkCulture">0.00</div><div class="kk-sub" id="kkCultureCt">0 items</div></div>
      <div class="kk-card unexpected"><div class="kk-lbl">⚡ Unexpected</div><div class="kk-amt" id="kkUnexp">0.00</div><div class="kk-sub" id="kkUnexpCt">0 items</div></div>
    </div>
  </div>

  <!-- Transactions -->
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Transactions <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px;letter-spacing:.3px">Tap=edit · Swipe=delete</span></div>
    <div style="padding:0 0" id="txList"></div>
  </div>
</div>

<!-- ══ PAGE: BUDGET ══ -->
<div class="page" id="pg-budget">
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Budget vs Actual</div>
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <div class="mchip on" id="bvMonthChip" onclick="openBudgetMonthPicker()">— Month —</div>
      <div class="mchip" onclick="openSheet('budgetEditSheet')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants)">✏️ Set Budget</div>
    </div>
    <div class="card">
      <table class="bvsa-table" id="bvsaTable">
        <thead><tr>
          <th>Category</th>
          <th>Budget</th>
          <th>Actual</th>
          <th>Deviation</th>
        </tr></thead>
        <tbody id="bvsaTbody"></tbody>
      </table>
    </div>
  </div>

  <!-- Bar+Line Budget vs Actual Chart -->
  <div class="sec" style="padding-top:16px;padding-bottom:76px">
    <div class="sec-title">Budget vs Actual — Monthly</div>
    <div class="card" style="padding:14px 12px 10px">
      <div id="bvaChartWrap">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="lc-legend-wrap" id="bvaLegend"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: ANALYTICS ══ -->
<div class="page" id="pg-analytics">
  <!-- Range selector -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Select Period</div>
    <div class="analytics-ctrl">
      <div class="ac-toggle">
        <button class="ac-btn active" id="acMonthly" onclick="setAcMode('monthly')">Monthly</button>
        <button class="ac-btn" id="acAccum" onclick="setAcMode('accum')">Accumulated</button>
      </div>
      <select class="fselect" id="acFromSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px"></select>
      <select class="fselect" id="acToSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px;display:none"></select>
    </div>
  </div>

  <!-- Summary row -->
  <div class="sec" style="padding-top:10px">
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
      <div class="ac-stat-card"><div class="ac-stat-lbl">Income</div><div class="ac-stat-val pos" id="acInc">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Expenses</div><div class="ac-stat-val neg" id="acExp">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Net</div><div class="ac-stat-val" id="acNet">0.00</div></div>
    </div>
  </div>

  <!-- Expense pie -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Expense Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="expPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="expPieSvg"></svg>
          <div class="pie-ctr" id="expPieCtr"></div>
        </div>
        <div class="pie-legend" id="expPieLgnd"></div>
      </div>
    </div>
  </div>

  <!-- Income pie -->
  <div class="sec" style="padding-top:14px;padding-bottom:76px">
    <div class="sec-title">Income Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="incPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="incPieSvg"></svg>
          <div class="pie-ctr" id="incPieCtr"></div>
        </div>
        <div class="pie-legend" id="incPieLgnd"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: INCOME ══ -->
<div class="page" id="pg-income">
  <div class="hero" style="background:linear-gradient(135deg,#1a3328 0%,#1e3d2f 100%);border-color:rgba(46,125,85,.25)">
    <div class="hero-eyebrow" style="color:rgba(126,232,168,.5)">Total Income · <span id="incLbl">—</span></div>
    <div class="hero-net pos" id="heroIncTotal">S$ 0.00</div>
    <div class="hero-row" style="border-color:rgba(126,232,168,.12)">
      <div class="hero-item"><div class="hero-item-lbl">Active</div><div class="hero-item-val g" id="heroActive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Passive</div><div class="hero-item-val b" id="heroPassive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Total</div><div class="hero-item-val g" id="heroIncYTD">0.00</div></div>
    </div>
  </div>
  <div class="month-scroll" id="incMScroll"></div>
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Income by Category</div>
    <div class="card" style="padding:13px 12px"><div id="incBars"></div></div>
  </div>
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Income Entries <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px">Tap=edit · Swipe=delete</span></div>
    <div id="incTxList"></div>
  </div>
</div>

<!-- ══ PAGE: SETTINGS ══ -->
<div class="page" id="pg-settings">
  <div class="sec"><div class="sec-title" style="padding-top:8px">Manage</div></div>
  <div class="card" style="margin:0 16px">
    <div class="si" onclick="openSheet('catSheet')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-text"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('incCatSheet')"><div class="si-ico" style="background:var(--income-bg)">💼</div><div class="si-text"><div class="si-title">Income Categories</div><div class="si-sub">Active vs passive</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('budgetEditSheet')"><div class="si-ico" style="background:var(--unexpected-bg)">🎯</div><div class="si-text"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set Kakeibo category budgets</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('importSheet')"><div class="si-ico" style="background:var(--culture-bg)">📂</div><div class="si-text"><div class="si-title">Import Statement</div><div class="si-sub">Upload CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="pullDividends()"><div class="si-ico" style="background:var(--passive-bg)">📈</div><div class="si-text"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker dividend data</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-text"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON backup</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="importBackupPrompt()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-text"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
  </div>
  <div class="sec" style="margin-top:18px">
    <div class="sec-title">Kakeibo Philosophy</div>
    <div class="card" style="margin:0;padding:13px 14px">
      <div style="display:flex;flex-direction:column;gap:9px;font-size:13px">
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--culture);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, growth</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--unexpected);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical</div></div>
      </div>
    </div>
  </div>
  <div style="text-align:center;padding:20px;font-family:var(--font-serif);font-style:italic;font-size:12px;color:var(--text3)">家計簿 · Your personal money journal</div>
</div>
```

  </div><!-- /content-area -->

  <!-- TAB BAR -->

  <div class="tab-bar">
    <div class="tab-item active" id="tab-journal" onclick="goTab('journal')"><div class="tab-icon">📔</div><div class="tab-label">Journal</div></div>
    <div class="tab-item" id="tab-budget" onclick="goTab('budget')"><div class="tab-icon">🎯</div><div class="tab-label">Budget</div></div>
    <div class="tab-item" id="tab-analytics" onclick="goTab('analytics')"><div class="tab-icon">📊</div><div class="tab-label">Analytics</div></div>
    <div class="tab-item" id="tab-income" onclick="goTab('income')"><div class="tab-icon">💰</div><div class="tab-label">Income</div></div>
    <div class="tab-item" id="tab-settings" onclick="goTab('settings')"><div class="tab-icon">⚙️</div><div class="tab-label">More</div></div>
  </div>
</div>

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<!-- TOAST -->

<div class="toast" id="toast"></div>
<!-- OVERLAY -->
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM DIALOG -->

<div class="confirm" id="confirmDlg">
  <div class="confirm-bg" onclick="closeConfirm()"></div>
  <div class="confirm-box">
    <div class="confirm-title" id="cfTitle">Delete entry?</div>
    <div class="confirm-text" id="cfText">This action cannot be undone.</div>
    <div class="confirm-acts">
      <button class="cbn cbn-cancel" onclick="closeConfirm()">Cancel</button>
      <button class="cbn cbn-del" id="cfOkBtn">Delete</button>
    </div>
  </div>
</div>

<!-- ── ADD/EDIT EXPENSE SHEET ── -->

<div class="sheet" id="expSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="expSheetTtl">Add Expense</div>
    <button class="sheet-x" onclick="closeSheet('expSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="expBanner" style="display:none">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDateTxt">Today</span></button>
      <div class="cal-pop" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur">S$</div><input class="famt-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="expCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="type-pills" id="expPills">
        <div class="tpill" data-t="needs" onclick="pickType(this,'needs')">🏠 Needs</div>
        <div class="tpill" data-t="wants" onclick="pickType(this,'wants')">✨ Wants</div>
        <div class="tpill" data-t="culture" onclick="pickType(this,'culture')">📚 Culture</div>
        <div class="tpill" data-t="unexpected" onclick="pickType(this,'unexpected')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="expNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn" id="expSaveBtn" onclick="saveExp()">Save Expense</button>
    <button class="btn danger" id="expDelBtn" style="display:none" onclick="delExp()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── ADD/EDIT INCOME SHEET ── -->

<div class="sheet" id="incSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="incSheetTtl" style="color:var(--income)">Add Income</div>
    <button class="sheet-x" onclick="closeSheet('incSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="incBanner" style="display:none;border-color:rgba(46,125,85,.25);background:var(--income-bg);color:var(--income)">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDateTxt">Today</span></button>
      <div class="cal-pop" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur" style="color:var(--income)">S$</div><input class="famt-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--income)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="incCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Income Type</label>
      <select class="fselect" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="incNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn inc" id="incSaveBtn" onclick="saveInc()">Save Income</button>
    <button class="btn danger" id="incDelBtn" style="display:none" onclick="delInc()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── BUDGET EDIT SHEET ── -->

<div class="sheet" id="budgetEditSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl">🎯 Set Budget</div>
    <button class="sheet-x" onclick="closeSheet('budgetEditSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="fg">
      <label class="flbl">Month</label>
      <select class="fselect" id="budgetMonthSel"></select>
    </div>
    <p style="font-size:12.5px;color:var(--text2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category for the selected month.</p>
    <div id="budgetEditBody"></div>
    <button class="btn" style="margin-top:14px" onclick="saveBudgets()">Save Budget</button>
  </div>
</div>

<!-- ── EXPENSE CATEGORIES SHEET ── -->

<div class="sheet" id="catSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Expense Categories</div><button class="sheet-x" onclick="closeSheet('catSheet')">✕</button></div>
  <div class="sheet-body" id="catBody"></div>
</div>

<!-- ── INCOME CATEGORIES SHEET ── -->

<div class="sheet" id="incCatSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--income)">Income Categories</div><button class="sheet-x" onclick="closeSheet('incCatSheet')">✕</button></div>
  <div class="sheet-body" id="incCatBody"></div>
</div>

<!-- ── IMPORT SHEET ── -->

<div class="sheet" id="importSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Import Statement</div><button class="sheet-x" onclick="closeSheet('importSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Upload a CSV or Excel (.xlsx) bank statement. Map columns, then import.</p>
    <div class="import-toggle">
      <button class="itbtn on-exp" id="itExp" onclick="setImpType('expense')">💸 Expenses</button>
      <button class="itbtn" id="itInc" onclick="setImpType('income')">💰 Income</button>
    </div>
    <div class="upload-zone" id="upZone" onclick="document.getElementById('stmtFile').click()"
         ondragover="event.preventDefault();this.classList.add('hover')"
         ondragleave="this.classList.remove('hover')"
         ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div>
      <div class="uz-txt">Tap to choose file<br><span style="color:var(--text3)">or drag & drop</span></div>
      <div class="uz-sub">CSV · Excel (.xlsx) · DBS · OCBC · UOB</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="sec-title" style="padding:0 0 9px">Map Columns</div>
      <div class="col-map-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="col-map-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="col-map-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="col-map-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto)</option></select></div>
      <div class="prev-box" id="prevBox">
        <div class="prev-title">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="prev-stats">
          <div class="pstat"><div class="pstat-v" id="statR">—</div><div class="pstat-l">Rows</div></div>
          <div class="pstat"><div class="pstat-v" id="statT">—</div><div class="pstat-l">Total S$</div></div>
          <div class="pstat"><div class="pstat-v" id="statD">—</div><div class="pstat-l">Skipped</div></div>
        </div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fselect" id="impDefCat"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- ── DIVIDEND PULL SHEET ── -->

<div class="sheet" id="divSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--passive)">📈 Pull Dividends</div><button class="sheet-x" onclick="closeSheet('divSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Paste dividend data from InvestTracker below. Expected format: one row per line with <strong>Date, Ticker, Amount</strong> (comma or tab separated). Or upload the exported CSV from your InvestTracker dividend page.</p>
    <div class="fg"><label class="flbl">Paste Dividend Data</label>
      <textarea class="finput" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00&#10;…"></textarea>
    </div>
    <div style="text-align:center;margin:6px 0;color:var(--text3);font-size:12px">— or —</div>
    <div class="upload-zone" onclick="document.getElementById('divFile').click()" style="padding:16px">
      <div class="uz-txt">Upload InvestTracker CSV export</div>
    </div>
    <div class="fg" style="margin-top:12px"><label class="flbl">Default Income Category</label>
      <select class="fselect" id="divCatSel"></select>
    </div>
    <button class="btn" onclick="importDividends()">Import Dividends</button>
  </div>
</div>

<!-- Hidden file inputs -->

<input type="file" id="stmtFile" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divFile"  accept=".csv,.txt"       style="display:none" onchange="handleDivFile(event)"/>
<input type="file" id="backupIn" accept=".json"            style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   DATA STORE
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EXP_CATS = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'culture'},
  {id:'c11',name:'Self-Care',type:'culture'},{id:'c12',name:'Gym / Wellness',type:'culture'},
  {id:'c13',name:'Medical',type:'unexpected'},{id:'c14',name:'Repairs',type:'unexpected'},
  {id:'c15',name:'Tax',type:'unexpected'},
];
const DEF_INC_CATS = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BUDGETS = {needs:2000, wants:800, culture:300, unexpected:500};

function loadDB(){
  try{const r=localStorage.getItem(SKEY);if(r)return JSON.parse(r);}catch(e){}
  return {transactions:[],income:[],expCats:DEF_EXP_CATS,incCats:DEF_INC_CATS,budgets:{...DEF_BUDGETS}};
}
function saveDB(){localStorage.setItem(SKEY,JSON.stringify(DB));}
let DB = loadDB();
if(!DB.budgets) DB.budgets={...DEF_BUDGETS};
if(!DB.budgetsByMonth) DB.budgetsByMonth={};

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calState={};
let expKType='', editExpId=null, editIncId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const S2=n=>n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fmtS=n=>'S$ '+S2(Math.abs(n));
const mk=d=>d.slice(0,7);
const mlbl=k=>{const[y,m]=k.split('-');return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'});};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const getEC=id=>DB.expCats.find(c=>c.id===id)||null;
const getIC=id=>DB.incCats.find(c=>c.id===id)||null;
const KK_ICO={needs:'🏠',wants:'✨',culture:'📚',unexpected:'⚡'};
const KK_CLR={needs:'var(--needs)',wants:'var(--wants)',culture:'var(--culture)',unexpected:'var(--unexpected)'};

function months(){
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  if(!s.size){const n=new Date();s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);}
  return[...s].sort().reverse();
}
function ensureMo(){
  const ms=months();
  if(!selMonth||!ms.includes(selMonth)){
    const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function dstr(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseDS(s){const[y,m,d]=s.split('-');return new Date(+y,+m-1,+d);}
function fmtDD(d){return d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* YTD helpers */
function ytdMonths(){
  const n=new Date(); const yr=n.getFullYear().toString();
  return months().filter(m=>m.startsWith(yr));
}
function ytdExp(){return DB.transactions.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0);}
function ytdInc(){return DB.income.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0);}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t){
  activeTab=t;
  document.querySelectorAll('.tab-item').forEach(el=>el.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('pg-'+t).classList.add('active');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--income)';fab.style.boxShadow='0 6px 20px rgba(46,125,85,.3)';}
    else{fab.style.background='var(--accent)';fab.style.boxShadow='0 6px 20px rgba(181,96,26,.35)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIncId=null;openSheet('incSheet');}
  else{editExpId=null;openSheet('expSheet');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureMo();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'—';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics'){buildAcSelectors();renderAnalytics();}
  if(activeTab==='income')    renderIncomePg();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=months(); ensureMo();
  ['mScroll','incMScroll'].forEach(id=>{
    const el=document.getElementById(id); el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureMo();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;

  document.getElementById('heroLbl').textContent=mlbl(selMonth);
  document.getElementById('incLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('heroNet');
  hn.textContent=(net<0?'−':'')+fmtS(net);
  hn.className='hero-net '+(net>=0?'pos':'neg');
  document.getElementById('heroInc').textContent=S2(totI);
  document.getElementById('heroExp').textContent=S2(totE);
  document.getElementById('heroYTD').textContent=S2(ytdInc()-ytdExp());
  document.getElementById('heroYTDExp').textContent=S2(ytdExp());

  // Kakeibo cards
  ['needs','wants','culture','unexpected'].forEach(t=>{
    const its=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;});
    const k=t.charAt(0).toUpperCase()+t.slice(1);
    document.getElementById('kk'+k).textContent=S2(its.reduce((s,i)=>s+i.amount,0));
    document.getElementById('kk'+k+'Ct').textContent=its.length+' item'+(its.length!==1?'s':'');
  });

  renderTxList('txList',txns,false);
}

/* ── Transaction list ── */
function renderTxList(cid, txns, isInc){
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    g.innerHTML=`<div class="tx-date-lbl">${d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'long'})}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml;
      if(isInc){
        const cat=getIC(tx.catId);type='income';ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active':'Passive');
        amtHtml=`<span style="color:var(--income)">+${S2(tx.amount)}</span>`;
      }else{
        const cat=getEC(tx.catId);type=cat?cat.type:'needs';
        ico=KK_ICO[type]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(type.charAt(0).toUpperCase()+type.slice(1));
        amtHtml=`−${S2(tx.amount)}`;
      }
      const did=isInc?`inc-${tx.id}`:`exp-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-item ${type}" id="${did}"
             ontouchstart="swS(event,'${did}')"
             ontouchmove="swM(event,'${did}')"
             ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-amt">${amtHtml}</div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureMo();
  document.getElementById('bvMonthChip').textContent=mlbl(selMonth);
  document.getElementById('bvMonthChip').className='mchip on';
  renderBvsaTable();
  renderBvaChart();
}

function openBudgetMonthPicker(){
  const ms=months(); const idx=ms.indexOf(selMonth);
  const next=ms[(idx+1)%ms.length];
  selMonth=next; renderAll();
}

function renderBvsaTable(){
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexC2={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  let totalBgt=0,totalAct=0;
  const tbody=document.getElementById('bvsaTbody');
  tbody.innerHTML='';

  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgtMonth[type])||0;
    const dev=act-bv;
    const pct=bv>0?(dev/bv*100):null;
    totalBgt+=bv; totalAct+=act;
    const cls=dev>0?'over':dev<0?'under':'zero';
    const devSign=dev>0?'+':'';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="bvsa-cat-name"><div class="bvsa-dot" style="background:${hexC2[type]}"></div>${labels[type]}</div></td>
      <td style="font-size:11px">${bv>0?S2(bv):'—'}</td>
      <td style="font-size:11px;color:${act>bv&&bv>0?'var(--over)':'inherit'}">${S2(act)}</td>
      <td><div class="dev-cell ${cls}">
        <span class="dev-amt">${bv>0?devSign+S2(Math.abs(dev)):'—'}</span>
        <span class="dev-pct">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });

  const totalDev=totalAct-totalBgt;
  const totalPct=totalBgt>0?(totalDev/totalBgt*100):null;
  const cls=totalDev>0?'over':totalDev<0?'under':'zero';
  const tr=document.createElement('tr');
  tr.className='bvsa-total-row';
  tr.innerHTML=`
    <td>Total</td>
    <td>${totalBgt>0?S2(totalBgt):'—'}</td>
    <td style="color:${totalDev>0?'var(--over)':'inherit'}">${S2(totalAct)}</td>
    <td><div class="dev-cell ${cls}">
      <span class="dev-amt">${totalBgt>0?(totalDev>=0?'+':'−')+S2(Math.abs(totalDev)):'—'}</span>
      <span class="dev-pct">${totalPct!==null?(totalPct>=0?'+':'')+totalPct.toFixed(2)+'%':'—'}</span>
    </div></td>`;
  tbody.appendChild(tr);
}

/* ── Budget vs Actual bar+line chart ── */
function renderBvaChart(){
  const svg=document.getElementById('bvaSvg');
  const lgnd=document.getElementById('bvaLegend');
  if(!svg||!lgnd)return;

  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'Needs',wants:'Wants',culture:'Culture',unexpected:'Unexpected'};
  const clrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});

  const actuals=types.map(t=>txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;}).reduce((s,tx)=>s+tx.amount,0));
  const budgets=types.map(t=>parseFloat(bgtMonth[t])||0);
  const maxV=Math.max(...actuals,...budgets,1);

  // Chart dimensions
  const W=320,H=160;
  const PAD={t:10,r:12,b:32,l:44};
  const iW=W-PAD.l-PAD.r, iH=H-PAD.t-PAD.b;
  const grpW=iW/types.length;
  const barW=grpW*0.55;

  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('height',H);

  let s='';
  // Y grid + labels
  [0,0.25,0.5,0.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.14)" stroke-width=".7"/>`;
    const lv=maxV*p;
    const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${parseFloat(yv)+3.5}" text-anchor="end" font-size="8" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  // X axis
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".8"/>`;

  types.forEach((t,i)=>{
    const bx=PAD.l+i*grpW+grpW/2;
    const act=actuals[i], bv=budgets[i];
    const actH=Math.max((act/maxV)*iH,act>0?2:0);
    const barX=bx-barW/2;
    const barY=PAD.t+iH-actH;
    // Bar (actual)
    s+=`<rect x="${barX.toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${actH.toFixed(1)}" rx="3" fill="${clrs[t]}" opacity=".85"/>`;
    // Actual value label on bar (if fits)
    if(actH>14) s+=`<text x="${bx.toFixed(1)}" y="${(barY+actH-4).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(barY-2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${clrs[t]}" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    // Budget line marker
    if(bv>0){
      const lineY=(PAD.t+iH-Math.max((bv/maxV)*iH,0)).toFixed(1);
      const x1=(bx-grpW*.42).toFixed(1), x2=(bx+grpW*.42).toFixed(1);
      s+=`<line x1="${x1}" y1="${lineY}" x2="${x2}" y2="${lineY}" stroke="${clrs[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${lineY}" r="2.5" fill="${clrs[t]}" opacity=".7"/>`;
    }
    // Category label
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t].slice(0,5)}</text>`;
  });

  svg.innerHTML=s;

  // Legend
  lgnd.innerHTML=`
    <div class="lc-legend-item"><div class="lc-leg-bar" style="background:var(--accent);opacity:.85"></div>Actual</div>
    <div class="lc-legend-item"><div class="lc-leg-line" style="color:var(--text3)"></div>Budget</div>
    ${types.map(t=>`<div class="lc-legend-item"><div class="lc-leg-bar" style="background:${clrs[t]};opacity:.8"></div>${labels[t]}</div>`).join('')}
  `;
}

/* Budget edit sheet — per-month */
function openBudgetEditSheet(){
  // Populate month selector
  const msel=document.getElementById('budgetMonthSel');
  const ms=months(); ensureMo();
  // Also add future months (next 3)
  const allMs=[...ms];
  const last=allMs[0]; // most recent
  const [ly,lm]=last.split('-').map(Number);
  for(let i=1;i<=3;i++){
    const nm=lm+i>12?lm+i-12:lm+i;
    const ny=lm+i>12?ly+1:ly;
    const mk2=`${ny}-${String(nm).padStart(2,'0')}`;
    if(!allMs.includes(mk2)) allMs.unshift(mk2);
  }
  msel.innerHTML=allMs.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}

function renderBudgetEditBody(monthKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[monthKey]||DB.budgets||{};
  const body=document.getElementById('budgetEditBody');
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexClrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
  body.innerHTML=types.map(t=>`
    <div class="budget-edit-row">
      <div class="budget-dot" style="background:${hexClrs[t]}"></div>
      <div class="budget-edit-label">${labels[t]}</div>
      <input class="budget-input" id="bi_${t}" type="number" inputmode="decimal" value="${existing[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}

function saveBudgets(){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const msel=document.getElementById('budgetMonthSel');
  const mKey=msel?msel.value:selMonth;
  const obj={};
  ['needs','wants','culture','unexpected'].forEach(t=>{
    obj[t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgetsByMonth[mKey]=obj;
  // Also update global fallback
  DB.budgets=obj;
  saveDB();closeSheet('budgetEditSheet');renderBudget();showToast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
let acMode='monthly'; // 'monthly' or 'accum'

function setAcMode(mode){
  acMode=mode;
  document.getElementById('acMonthly').classList.toggle('active',mode==='monthly');
  document.getElementById('acAccum').classList.toggle('active',mode==='accum');
  const toSel=document.getElementById('acToSel');
  toSel.style.display=mode==='accum'?'':'none';
  renderAnalytics();
}

function buildAcSelectors(){
  const ms=months();
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const curFrom=fromSel.value||selMonth||ms[0];
  const curTo=toSel.value||ms[0];
  fromSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curFrom?' selected':''}>${mlbl(m)}</option>`).join('');
  toSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curTo?' selected':''}>${mlbl(m)}</option>`).join('');
  fromSel.onchange=renderAnalytics;
  toSel.onchange=renderAnalytics;
}

function getAcTxns(){
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const fromM=fromSel?fromSel.value:selMonth;
  if(acMode==='monthly'){
    return {
      txns:DB.transactions.filter(t=>mk(t.date)===fromM),
      incs:DB.income.filter(t=>mk(t.date)===fromM),
      label:mlbl(fromM)
    };
  } else {
    const toM=toSel?toSel.value:fromM;
    const [f0,t0]=[fromM,toM].sort();
    const inRange=m=>m>=f0&&m<=t0;
    return {
      txns:DB.transactions.filter(t=>inRange(mk(t.date))),
      incs:DB.income.filter(t=>inRange(mk(t.date))),
      label:`${mlbl(f0)} → ${mlbl(t0)}`
    };
  }
}

function renderAnalytics(){
  buildAcSelectors();
  const {txns,incs,label}=getAcTxns();
  const totalExp=txns.reduce((s,t)=>s+t.amount,0);
  const totalInc=incs.reduce((s,i)=>s+i.amount,0);
  const net=totalInc-totalExp;
  document.getElementById('acInc').textContent=S2(totalInc);
  document.getElementById('acExp').textContent=S2(totalExp);
  const netEl=document.getElementById('acNet');
  netEl.textContent=(net<0?'−':'')+S2(Math.abs(net));
  netEl.className='ac-stat-val '+(net>=0?'pos':'neg');

  renderPieChart('expPieSvg','expPieLgnd','expPieCtr', buildExpPieData(txns), 'S$ '+S2(totalExp), 'Expenses');
  renderPieChart('incPieSvg','incPieLgnd','incPieCtr', buildIncPieData(incs), 'S$ '+S2(totalInc), 'Income');
}

function buildExpPieData(txns){
  const kk={needs:{v:0,lbl:'🏠 Needs',clr:'#4a7c6f'},wants:{v:0,lbl:'✨ Wants',clr:'#b5601a'},culture:{v:0,lbl:'📚 Culture',clr:'#7055a0'},unexpected:{v:0,lbl:'⚡ Unexpected',clr:'#a07820'}};
  txns.forEach(t=>{const c=getEC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  return Object.entries(kk).filter(([,d])=>d.v>0).map(([k,d])=>({name:d.lbl,value:d.v,color:d.clr}));
}

function buildIncPieData(incs){
  // Group by income category
  const cats={};
  const CAT_CLRS=['#2e7d55','#1e6a8a','#5e8a2e','#6e4a8a','#8a6e2e','#2e5a7d'];
  incs.forEach(i=>{
    const c=getIC(i.catId);const n=c?c.name:'Other';
    if(!cats[n])cats[n]=0; cats[n]+=i.amount;
  });
  return Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:CAT_CLRS[i%CAT_CLRS.length]}));
}

function renderPieChart(svgId, lgndId, ctrId, data, centerAmt, centerLbl){
  const svg=document.getElementById(svgId);
  const lgnd=document.getElementById(lgndId);
  const ctr=document.getElementById(ctrId);
  if(!svg||!lgnd||!ctr)return;
  svg.innerHTML='';lgnd.innerHTML='';

  ctr.innerHTML=`<div class="pie-ctr-amt">${centerAmt}</div><div class="pie-ctr-lbl">${centerLbl}</div>`;

  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    // Empty circle
    svg.innerHTML='<circle cx="60" cy="60" r="48" fill="none" stroke="rgba(139,118,90,.18)" stroke-width="12"/>';
    lgnd.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';
    return;
  }

  // SVG pie (viewBox 0 0 120 120, cx=cy=60, r=48, stroke-width=16)
  const cx=60,cy=60,r=48,sw=16;
  const circ=2*Math.PI*r;
  let offset=0;
  data.forEach(d=>{
    const pct=d.value/total;
    const dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);
    c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-offset*circ).toFixed(3));
    svg.appendChild(c);
    offset+=pct;
  });
  // White hole
  const hole=document.createElementNS('http://www.w3.org/2000/svg','circle');
  hole.setAttribute('cx',cx);hole.setAttribute('cy',cy);hole.setAttribute('r',r-sw/2-4);hole.setAttribute('fill','var(--bg-card)');
  svg.appendChild(hole);

  // Legend
  lgnd.innerHTML=data.map(d=>{
    const pct=(d.value/total*100).toFixed(1);
    return`<div class="pie-lg-row">
      <div class="pie-lg-dot" style="background:${d.color}"></div>
      <div class="pie-lg-name">${esc(d.name)}</div>
      <div class="pie-lg-pct">${pct}%</div>
      <div class="pie-lg-amt">${S2(d.value)}</div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncomePg(){
  ensureMo();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('heroIncTotal').textContent=fmtS(tot);
  document.getElementById('heroActive').textContent=S2(act);
  document.getElementById('heroPassive').textContent=S2(pas);
  document.getElementById('heroIncYTD').textContent=S2(ytdInc());
  const cats={};
  items.forEach(i=>{const c=getIC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars');
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="bar-row"><div class="bar-lbl">${esc(n)}</div><div class="bar-track"><div class="bar-fill" style="width:${(v/max*100).toFixed(1)}%;background:var(--income)"></div></div><div class="bar-val">${S2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calState[id]={year:date.getFullYear(),month:date.getMonth(),sel:date,cb};renderCal(id);}
function renderCal(id){
  const s=calState[id];if(!s)return;
  const el=document.getElementById(id);
  const {year,month,sel}=s;
  const fd=new Date(year,month,1).getDay();
  const dim=new Date(year,month+1,0).getDate();
  const today=new Date();
  const ml=new Date(year,month).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-hdr"><button class="cal-nav" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nav" onclick="calNv('${id}',1)">›</button></div><div class="cal-grid">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d empty"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===year&&today.getMonth()===month&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===year&&sel.getMonth()===month&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' today':''}${iS?' sel':''}" onclick="calPk('${id}',${year},${month},${d})">${d}</div>`;
  }
  h+='</div>';el.innerHTML=h;
}
function calNv(id,d){const s=calState[id];s.month+=d;if(s.month<0){s.month=11;s.year--;}if(s.month>11){s.month=0;s.year++;}renderCal(id);}
function calPk(id,y,m,d){const s=calState[id];s.sel=new Date(y,m,d);s.cb(s.sel);renderCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSheet')        prepExp();
  if(id==='incSheet')        prepInc();
  if(id==='catSheet')        renderCatSheet();
  if(id==='incCatSheet')     renderIncCatSheet();
  if(id==='budgetEditSheet') openBudgetEditSheet();
  if(id==='divSheet')        prepDivSheet();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  const any=document.querySelectorAll('.sheet.on').length>0;
  if(!any) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense form ── */
function prepExp(){
  const isEdit=editExpId!==null;
  document.getElementById('expSheetTtl').textContent=isEdit?'Edit Expense':'Add Expense';
  document.getElementById('expSaveBtn').textContent=isEdit?'Update Expense':'Save Expense';
  document.getElementById('expBanner').style.display=isEdit?'':'none';
  document.getElementById('expDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KK_ICO[c.type]} ${c.name}</option>`;});
  sel.onchange=()=>{const c=getEC(sel.value);if(c)autoType(c.type);};
  if(isEdit){
    const tx=DB.transactions.find(t=>t.id===editExpId);if(!tx)return;
    expDate=parseDS(tx.date);
    document.getElementById('expDateTxt').textContent=fmtDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId;autoType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDateTxt').textContent='Today — '+fmtDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));expKType='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDateTxt').textContent=fmtDD(d);});
}
function autoType(t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKType=t;}
function pickType(el,t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKType=t;}

/* ── Income form ── */
function prepInc(){
  const isEdit=editIncId!==null;
  document.getElementById('incSheetTtl').textContent=isEdit?'Edit Income':'Add Income';
  document.getElementById('incSaveBtn').textContent=isEdit?'Update Income':'Save Income';
  document.getElementById('incBanner').style.display=isEdit?'':'none';
  document.getElementById('incDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isEdit){
    const item=DB.income.find(i=>i.id===editIncId);if(!item)return;
    incDate=parseDS(item.date);
    document.getElementById('incDateTxt').textContent=fmtDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDateTxt').textContent='Today — '+fmtDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value='';document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDateTxt').textContent=fmtDD(d);});
}

/* ─ Edit tap ─ */
function editExp(id){
  const el=document.getElementById('exp-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editExpId=id;openSheet('expSheet');
}
function editInc(id){
  const el=document.getElementById('inc-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIncId=id;openSheet('incSheet');
}

/* ─ Save ─ */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  const cat=getEC(catId);const type=cat?cat.type:(expKType||'needs');
  if(editExpId){
    const i=DB.transactions.findIndex(t=>t.id===editExpId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    showToast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate));
    showToast('✓ Expense saved','ok');
  }
  saveDB();closeSheet('expSheet');renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  if(editIncId){
    const i=DB.income.findIndex(x=>x.id===editIncId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    showToast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate));
    showToast('✓ Income saved','ok');
  }
  saveDB();closeSheet('incSheet');renderAll();
}
function delExp(){showConfirm('Delete expense?','This cannot be undone.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editExpId);saveDB();closeSheet('expSheet');renderAll();showToast('Deleted','ok');});}
function delInc(){showConfirm('Delete income entry?','This cannot be undone.',()=>{DB.income=DB.income.filter(i=>i.id!==editIncId);saveDB();closeSheet('incSheet');renderAll();showToast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE-TO-DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,cx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;cx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault();cx=e.touches[0].clientX;
  const sh=sx-cx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,88)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-cx;const el=document.getElementById(id);
  if(dx>70){
    if(el)el.style.transform='translateX(-88px)';
    const realId=id.replace(/^(exp-|inc-)/,'');
    showConfirm('Delete entry?','This cannot be undone.',()=>{
      if(isInc)DB.income=DB.income.filter(i=>i.id!==realId);
      else DB.transactions=DB.transactions.filter(t=>t.id!==realId);
      saveDB();renderAll();showToast('Deleted','ok');
    },()=>{if(el)el.style.transform='';});
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showConfirm(title,text,ok,cx){
  _cfOk=ok;_cfCx=cx||null;
  document.getElementById('cfTitle').textContent=title;
  document.getElementById('cfText').textContent=text;
  document.getElementById('confirmDlg').classList.add('on');
}
function closeConfirm(){
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;
}
document.getElementById('cfOkBtn').onclick=()=>{
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfOk){_cfOk();_cfOk=null;}
};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
const hexC={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
function renderCatSheet(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${hexC[c.type]||'#888'}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chExpCT('${c.id}',this.value)">${['needs','wants','culture','unexpected'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}</select><button class="cm-del" onclick="rmExpC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="ncn" placeholder="New category…" type="text"/><select class="fselect" id="nct" style="width:110px;font-size:12px;padding:8px 28px 8px 8px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="culture">📚 Culture</option><option value="unexpected">⚡ Unexpected</option></select><button class="add-btn" onclick="addExpC()">Add</button></div>`;
  body.innerHTML=h;
}
function chExpCT(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSheet();}}
function rmExpC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSheet();renderAll();}
function addExpC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){showToast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSheet();showToast('✓ Added','ok');}

function renderIncCatSheet(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--income)':'var(--passive)';
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${clr}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type" style="color:${clr}">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chIncCT('${c.id}',this.value)"><option value="active"${c.type==='active'?' selected':''}>Active</option><option value="passive"${c.type==='passive'?' selected':''}>Passive</option></select><button class="cm-del" onclick="rmIncC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="nin" placeholder="New income category…" type="text"/><select class="fselect" id="nit" style="width:100px;font-size:12px;padding:8px 28px 8px 8px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-btn inc" onclick="addIncC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIncCT(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSheet();}}
function rmIncC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSheet();}
function addIncC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){showToast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSheet();showToast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   DIVIDEND PULL (InvestTracker integration)
═══════════════════════════════════════════════════ */
function pullDividends(){
  const sel=document.getElementById('divCatSel');
  if(sel){
    sel.innerHTML='';
    DB.incCats.filter(c=>c.type==='passive').forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
    // pre-select "Dividends" if it exists
    const divCat=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
    if(divCat)sel.value=divCat.id;
  }
  openSheet('divSheet');
}
function prepDivSheet(){
  const sel=document.getElementById('divCatSel');
  sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivFile(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{ document.getElementById('divPaste').value=ev.target.result; };
  r.readAsText(f); e.target.value='';
}
function importDividends(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCatSel').value;
  if(!raw){showToast('Paste or upload dividend data','err');return;}
  let added=0,skipped=0;
  const lines=raw.split(/\r?\n/).filter(l=>l.trim());
  lines.forEach(line=>{
    // Skip header-like lines
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/)) return;
    // Split by comma or tab
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    // Find date, ticker/desc, amount
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{
      if(!dt){const pd=parseDate(p);if(pd)dt=pd;}
      if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);
      if(!desc&&isNaN(parseFloat(p))&&!parseDate(p))desc=p;
    });
    if(!dt||!amt){skipped++;return;}
    // Avoid duplicates
    const exists=DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId);
    if(exists){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSheet');renderAll();
  showToast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   CSV / XLSX IMPORT  (FIXED: robust number parsing)
═══════════════════════════════════════════════════ */
function setImpType(t){
  impType=t;
  document.getElementById('itExp').className='itbtn'+(t==='expense'?' on-exp':'');
  document.getElementById('itInc').className='itbtn'+(t==='income'?' on-inc':'');
  updImpCatDd();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZone').classList.remove('hover');const f=e.dataTransfer.files[0];if(f)processFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)processFile(f);e.target.value='';}

function processFile(f){
  const nm=f.name.toLowerCase();
  if(nm.endsWith('.csv')){
    const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);
  } else if(nm.endsWith('.xlsx')||nm.endsWith('.xls')){
    const r=new FileReader();r.onload=ev=>parseXLSX_async(ev.target.result);r.readAsArrayBuffer(f);
  } else showToast('Upload CSV or Excel file','err');
}

/* ── Rock-solid CSV parser ── */
function parseCSV(text){
  // Normalise line endings, strip BOM
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n');
  // Find first non-empty line as header
  let hi=0; while(hi<lines.length&&!lines[hi].trim()) hi++;
  if(hi>=lines.length){showToast('Empty file','err');return;}
  stmtHdrs=csvLine(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim()) continue;
    const vals=csvLine(lines[i]);
    if(vals.every(v=>!v.trim())) continue;
    const row={};
    stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){showToast('No data rows found','err');return;}
  showMapper();
}

/* RFC-4180 compliant CSV line splitter */
function csvLine(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(inQ&&line[i+1]==='"'){cur+='"';i++;}
      else inQ=!inQ;
    } else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);
  return res.map(s=>s.replace(/^"|"$/g,''));
}

/* ── XLSX via DecompressionStream (async) ── */
async function parseXLSX_async(buf){
  showToast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const skey=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const sheet=zip[skey]||'';
    const rows=parseSheetXML(sheet,ss);
    if(!rows.length){showToast('No data in sheet','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){showToast('No data rows found','err');return;}
    showMapper();
  }catch(e){showToast('Excel parse failed — try CSV export','err');console.error(e);}
}

async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf);
  const files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true);
    const csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true);
    const exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl;
    const cd=bytes.slice(ds,ds+csz);
    if(comp===0){files[fn]=new TextDecoder().decode(cd);}
    else if(comp===8){
      try{
        if(typeof DecompressionStream!=='undefined'){
          const ds2=new DecompressionStream('deflate-raw');
          const w=ds2.writable.getWriter(),r2=ds2.readable.getReader();
          w.write(cd);w.close();
          const chunks=[];let done=false;
          while(!done){const{value,done:d}=await r2.read();if(d){done=true;}else chunks.push(value);}
          const total=chunks.reduce((s,c)=>s+c.length,0);
          const out=new Uint8Array(total);let pos=0;
          chunks.forEach(c=>{out.set(c,pos);pos+=c.length;});
          files[fn]=new TextDecoder().decode(out);
        }
      }catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}

function parseSSXML(xml){
  if(!xml)return[];
  const res=[];
  const re=/<si>([\s\S]*?)<\/si>/g;let m;
  while((m=re.exec(xml))!==null){
    // Extract all <t> text within this <si>
    const txt=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));
    res.push(txt.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));
  }
  return res;
}

function parseSheetXML(xml,ss){
  if(!xml)return[];
  const rows=[];
  const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;
  while((rm=rRe.exec(xml))!==null){
    const rowXml=rm[1];const cells=[];
    const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;
    while((cm=cRe.exec(rowXml))!==null){
      const attrs=cm[1],inner=cm[2];
      const t=(attrs.match(/\bt="([^"]+)/)||[])[1]||'';
      const v=(inner.match(/<v>([^<]*)<\/v>/)||[])[1]||'';
      const fi=(inner.match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';
      let val='';
      if(fi)val=fi;
      else if(t==='s')val=ss[parseInt(v)]||'';
      else if(t==='str')val=v;
      else val=v;  // numeric or date serial — keep as string, parseAmount handles it
      cells.push(val);
    }
    if(cells.length)rows.push(cells);
  }
  return rows;
}

/* ── Column mapper ── */
function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  // Auto-detect
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  document.getElementById('mCat').value=pick(['categ','type'])||'';
  updImpCatDd();
  renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCatDd(){
  const sel=document.getElementById('impDefCat');sel.innerHTML='';
  (impType==='income'?DB.incCats:DB.expCats).forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
}
function colVal(row,selId){
  const idx=parseInt(document.getElementById(selId).value);
  if(isNaN(idx))return'';
  return String(Object.values(row)[idx]||'').trim();
}

/* ── FIXED: parseAmount — handles all bank statement formats ── */
function parseAmount(s){
  if(s===null||s===undefined)return 0;
  let str=String(s).trim();
  if(!str||str==='—'||str==='-'||str.toLowerCase()==='nil')return 0;
  // Handle parentheses for negative: (123.45) → -123.45
  const neg=str.startsWith('(')||str.startsWith('-');
  // Strip everything except digits, dot, comma
  str=str.replace(/[^0-9.,]/g,'');
  if(!str)return 0;
  // Handle comma as thousands separator (1,234.56) vs decimal (1.234,56)
  const lastComma=str.lastIndexOf(','),lastDot=str.lastIndexOf('.');
  if(lastComma>lastDot){
    // European format: 1.234,56 — comma is decimal
    str=str.replace(/\./g,'').replace(',','.');
  } else {
    // Standard: 1,234.56 — comma is thousands
    str=str.replace(/,/g,'');
  }
  const n=parseFloat(str);
  return isNaN(n)?0:(neg?-Math.abs(n):n);
}

/* ── FIXED: parseDate — handles all common SG bank formats ── */
function parseDate(s){
  if(!s)return null;
  let str=String(s).trim().replace(/^"|"$/g,'');
  if(!str)return null;
  // Already ISO
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD/MM/YYYY or DD-MM-YYYY
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{
    const[,a,b,y]=m;const yr=y.length===2?'20'+y:y;
    // SG/UK: DD/MM
    return`${yr}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;
  }}
  // YYYY/MM/DD
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD MMM YYYY or DD MMM YY
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{
    const mo3=m[2].toLowerCase().slice(0,3);
    const yr=m[3].length===2?'20'+m[3]:m[3];
    return`${yr}-${mo[mo3]||'01'}-${m[1].padStart(2,'0')}`;
  }}
  // MMM DD YYYY
  if((m=str.match(/^([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})$/))){{
    const yr=m[3];
    return`${yr}-${mo[m[1].toLowerCase()]||'01'}-${m[2].padStart(2,'0')}`;
  }}
  // Excel date serial (numeric)
  const serial=parseFloat(str);
  if(!isNaN(serial)&&serial>1000&&serial<100000){
    // Excel epoch is 1900-01-01 (serial 1), but has leap-year bug so offset by 25569 for Unix epoch
    const d=new Date((serial-25569)*86400*1000);
    if(!isNaN(d.getTime()))return dstr(d);
  }
  // Native parse fallback
  const nd=new Date(str);
  if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}

function renderPreview(){
  const pvBox=document.getElementById('prevBox'); pvBox.className='prev-box on';
  const pv=document.getElementById('prevRows');
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(row=>{
    const a=parseAmount(colVal(row,'mAmt')),d=parseDate(colVal(row,'mDate'));
    if(d&&a!==0)valid++,total+=Math.abs(a); else skipped++;
  });
  document.getElementById('prevCt').textContent=`(${valid} valid / ${parsedRows.length} total)`;
  document.getElementById('statR').textContent=valid;
  document.getElementById('statT').textContent=S2(total);
  document.getElementById('statD').textContent=skipped;
  const sample=parsedRows.slice(0,5);
  pv.innerHTML=sample.map(row=>{
    const d=parseDate(colVal(row,'mDate'))||'?';
    const desc=colVal(row,'mDesc')||'—';
    const a=parseAmount(colVal(row,'mAmt'));
    return`<div class="prev-row"><div class="prev-dt">${d}</div><div class="prev-desc" title="${esc(desc)}">${esc(desc)}</div><div class="prev-amt ${impType==='income'?'inc-a':'exp-a'}">${impType==='income'?'+':'−'}${S2(Math.abs(a))}</div></div>`;
  }).join('');
}

/* ── Keyword-based auto-category ── */
const EXP_KW=[
  [/grab|gojek|taxi|mrt|bus|ez.link|comfortdelgro|transport/i,'Transport'],
  [/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart|shop.n.save/i,'Groceries'],
  [/restaurant|cafe|café|kopi|hawker|food|mcdonald|kfc|subway|starbucks|din.tai|din tai|dining/i,'Dining Out'],
  [/netflix|spotify|steam|cinema|shaw|cathay|movie|entertainment|game/i,'Entertainment'],
  [/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|doctor|dental/i,'Medical'],
  [/insurance|prudential|aia|great.eastern|aviva|manulife|tokio/i,'Insurance'],
  [/book|course|education|udemy|coursera|skillsfuture|training/i,'Books & Edu'],
  [/gym|fitness|yoga|spa|wellness|massage/i,'Gym / Wellness'],
  [/iras|tax/i,'Tax'],
  [/repair|renovation|plumb|electrician/i,'Repairs'],
];
const INC_KW=[
  [/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],
  [/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],
  [/bonus/i,'Bonus'],[/freelance|consulting/i,'Freelance'],
];

function doImport(){
  const defCatId=document.getElementById('impDefCat').value;
  let added=0,skipped=0;
  parsedRows.forEach(row=>{
    const dt=parseDate(colVal(row,'mDate'));
    const amt=parseAmount(colVal(row,'mAmt'));
    const desc=colVal(row,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCatId;
    if(impType==='expense'){
      for(const[re,name] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getEC(catId);
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'needs',note:desc});
    }else{
      for(const[re,name] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getIC(catId);
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'active',note:desc});
    }
    added++;
  });
  saveDB();closeSheet('importSheet');renderAll();
  showToast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];
  document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   EXPORT / RESTORE
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();
  URL.revokeObjectURL(u);showToast('✓ Exported','ok');
}
function importBackupPrompt(){document.getElementById('backupIn').click();}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);if(d.transactions){DB=d;if(!DB.budgets)DB.budgets={...DEF_BUDGETS};saveDB();renderAll();showToast('✓ Restored','ok');}else showToast('Invalid file','err');}
    catch{showToast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let tt;
function showToast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   MISC
═══════════════════════════════════════════════════ */
function goToday(){
  const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  if(months().includes(cur)){selMonth=cur;renderAll();}
}

window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal-pop')&&!e.target.closest('.date-btn'))
    document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>

<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="default"/>
<meta name="apple-mobile-web-app-title" content="Kakeibo"/>
<meta name="theme-color" content="#f5efe6"/>
<link rel="manifest" href="manifest.json"/>
<link rel="apple-touch-icon" href="icon-192.png"/>
<title>Kakeibo — Money Journal</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
/* ══════════════════════════════════════
   DESIGN TOKENS — CHAMPAGNE EARTHY THEME
══════════════════════════════════════ */
:root{
  /* Backgrounds — warm champagne */
  --bg:        #f5efe6;
  --bg2:       #ede5d8;
  --bg3:       #e3d9c8;
  --bg4:       #d4c8b4;
  --bg-card:   #faf6f0;
  --bg-deep:   #c8b99a;

/* Borders */
–border:    rgba(139,118,90,0.18);
–border2:   rgba(139,118,90,0.32);

/* Text */
–text:      #2d2417;
–text2:     #6b5a44;
–text3:     #9c8a73;
–text-inv:  #faf6f0;

/* Kakeibo accent palette */
–needs:     #4a7c6f;   /* teal-green */
–needs-bg:  rgba(74,124,111,0.10);
–wants:     #b5601a;   /* burnt sienna */
–wants-bg:  rgba(181,96,26,0.10);
–culture:   #7055a0;   /* muted purple */
–culture-bg:rgba(112,85,160,0.10);
–unexpected:#a07820;   /* amber-gold */
–unexpected-bg:rgba(160,120,32,0.10);

/* Income */
–income:    #2e7d55;
–income-bg: rgba(46,125,85,0.10);
–passive:   #1e6a8a;
–passive-bg:rgba(30,106,138,0.10);

/* Semantic */
–positive:  #2e7d55;
–negative:  #b03a2e;
–accent:    #b5601a;
–gold:      #a07820;

/* Budget deviation */
–over:      #b03a2e;
–over-bg:   rgba(176,58,46,0.08);
–under:     #2e7d55;
–under-bg:  rgba(46,125,85,0.08);

/* Layout */
–radius:    14px;
–radius-sm: 9px;
–tab-h:     58px;
–header-h:  62px;
–safe-top:  env(safe-area-inset-top,0px);
–safe-bot:  env(safe-area-inset-bottom,0px);

/* Typography */
–font-serif: ‘Lora’, Georgia, serif;
–font-sans:  ‘IBM Plex Sans’, ‘Helvetica Neue’, sans-serif;
–font-mono:  ‘IBM Plex Mono’, ‘Courier New’, monospace;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{height:100%}
body{
font-family:var(–font-sans);
background:var(–bg);
color:var(–text);
height:100%;
overflow:hidden;
-webkit-font-smoothing:antialiased;
-webkit-tap-highlight-color:transparent;
user-select:none;
font-size:14px;
line-height:1.5;
}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-thumb{background:var(–bg4);border-radius:3px}

/* ══════════════════════════════════════
SHELL
══════════════════════════════════════ */
#app{display:flex;flex-direction:column;height:100%;max-width:430px;margin:0 auto;overflow:hidden;position:relative}

.header{
flex-shrink:0;
height:calc(var(–header-h) + var(–safe-top));
padding-top:var(–safe-top);
background:var(–bg);
border-bottom:1px solid var(–border2);
display:flex;align-items:flex-end;
padding-bottom:12px;padding-inline:20px;gap:10px;
z-index:50;position:relative;
}
.header-title{
font-family:var(–font-serif);
font-size:21px;font-weight:700;
letter-spacing:-.3px;flex:1;
color:var(–text);
}
.header-title em{color:var(–accent);font-style:italic}
.header-pill{
font-family:var(–font-mono);font-size:11px;
color:var(–text2);background:var(–bg3);
border:1px solid var(–border2);border-radius:20px;
padding:4px 11px;cursor:pointer;transition:all .2s;
}
.header-pill:active{transform:scale(.96)}

.content-area{flex:1;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch}

.tab-bar{
flex-shrink:0;
height:calc(var(–tab-h) + var(–safe-bot));
padding-bottom:var(–safe-bot);
background:var(–bg-card);
border-top:1.5px solid var(–border2);
display:flex;align-items:stretch;z-index:50;
}
.tab-item{
flex:1;display:flex;flex-direction:column;
align-items:center;justify-content:center;gap:3px;
cursor:pointer;padding-top:7px;
transition:all .2s;-webkit-tap-highlight-color:transparent;
}
.tab-item:active{transform:scale(.9)}
.tab-icon{font-size:19px;transition:transform .2s}
.tab-item.active .tab-icon{transform:scale(1.12)}
.tab-label{font-size:10px;font-weight:600;color:var(–text3);letter-spacing:.6px;text-transform:uppercase;font-family:var(–font-sans)}
.tab-item.active .tab-label{color:var(–accent)}

/* ══════════════════════════════════════
PAGES
══════════════════════════════════════ */
.page{display:none;animation:pgIn .22s ease;padding-bottom:24px}
.page.active{display:block}
@keyframes pgIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}

/* ══════════════════════════════════════
COMMON LAYOUT PIECES
══════════════════════════════════════ */
.sec{padding:14px 16px 0}
.sec-title{
font-family:var(–font-serif);font-size:12px;font-weight:600;
color:var(–text3);letter-spacing:1.8px;text-transform:uppercase;
margin-bottom:10px;padding-left:2px;
}
.card{
background:var(–bg-card);
border:1px solid var(–border);
border-radius:var(–radius);
overflow:hidden;
}

/* ── Hero ── */
.hero{
margin:14px 16px 10px;
background:var(–text);
border-radius:18px;
padding:22px 20px 18px;
position:relative;overflow:hidden;
}
.hero::after{
content:’’;position:absolute;
top:-40px;right:-30px;
width:140px;height:140px;
border-radius:50%;
background:rgba(255,255,255,.04);
pointer-events:none;
}
.hero-eyebrow{
font-family:var(–font-mono);font-size:10px;
color:rgba(255,255,255,.5);letter-spacing:2px;
text-transform:uppercase;margin-bottom:6px;
}
.hero-net{
font-family:var(–font-serif);font-size:40px;font-weight:700;
letter-spacing:-1.5px;line-height:1;color:#fff;
transition:color .3s;
}
.hero-net.pos{color:#7ee8a8}
.hero-net.neg{color:#f09090}
.hero-row{display:flex;gap:20px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}
.hero-item{}
.hero-item-lbl{font-size:10px;color:rgba(255,255,255,.45);letter-spacing:.8px;text-transform:uppercase;margin-bottom:3px;font-family:var(–font-sans)}
.hero-item-val{font-family:var(–font-mono);font-size:13px;font-weight:500;color:#fff}
.hero-item-val.g{color:#7ee8a8}
.hero-item-val.r{color:#f09090}
.hero-item-val.b{color:#90c8f0}

/* ── Month scroller ── */
.month-scroll{display:flex;gap:7px;padding:4px 16px 6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.month-scroll::-webkit-scrollbar{display:none}
.mchip{
flex-shrink:0;padding:6px 13px;border-radius:18px;
font-size:12px;font-weight:500;white-space:nowrap;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);cursor:pointer;transition:all .16s;
font-family:var(–font-sans);
}
.mchip.on{background:var(–accent);border-color:var(–accent);color:#fff}
.mchip:active{transform:scale(.94)}

/* ── Kakeibo summary cards ── */
.kk-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 16px;margin-top:2px}
.kk-card{
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:13px 12px;
position:relative;overflow:hidden;
}
.kk-card::before{
content:’’;position:absolute;left:0;top:0;bottom:0;
width:3px;border-radius:0 2px 2px 0;
}
.kk-card.needs::before{background:var(–needs)}
.kk-card.wants::before{background:var(–wants)}
.kk-card.culture::before{background:var(–culture)}
.kk-card.unexpected::before{background:var(–unexpected)}
.kk-lbl{font-size:10px;color:var(–text3);letter-spacing:.7px;text-transform:uppercase;margin-bottom:5px;font-family:var(–font-sans)}
.kk-amt{font-family:var(–font-mono);font-size:17px;font-weight:500;color:var(–text)}
.kk-sub{font-size:10px;color:var(–text3);margin-top:2px;font-family:var(–font-sans)}

/* ── Transaction list ── */
.tx-wrap{position:relative;border-radius:var(–radius-sm);margin-bottom:6px;overflow:hidden}
.tx-del-bg{
position:absolute;right:0;top:0;bottom:0;width:80px;
background:rgba(176,58,46,.15);
display:flex;align-items:center;justify-content:center;
color:var(–negative);font-size:18px;
border-radius:0 var(–radius-sm) var(–radius-sm) 0;
}
.tx-item{
display:flex;align-items:center;gap:11px;
padding:11px 13px;
background:var(–bg-card);border:1px solid var(–border);
border-radius:var(–radius-sm);cursor:pointer;
position:relative;overflow:hidden;
transition:border-color .15s;will-change:transform;
}
.tx-item::before{content:’’;position:absolute;left:0;top:0;bottom:0;width:3px}
.tx-item.needs::before{background:var(–needs)}
.tx-item.wants::before{background:var(–wants)}
.tx-item.culture::before{background:var(–culture)}
.tx-item.unexpected::before{background:var(–unexpected)}
.tx-item.income::before{background:var(–income)}
.tx-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}
.tx-item.needs .tx-ico{background:var(–needs-bg)}
.tx-item.wants .tx-ico{background:var(–wants-bg)}
.tx-item.culture .tx-ico{background:var(–culture-bg)}
.tx-item.unexpected .tx-ico{background:var(–unexpected-bg)}
.tx-item.income .tx-ico{background:var(–income-bg)}
.tx-info{flex:1;min-width:0}
.tx-name{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(–text)}
.tx-sub{font-size:11px;color:var(–text3);margin-top:1px}
.tx-amt{font-family:var(–font-mono);font-size:14px;font-weight:500;flex-shrink:0;color:var(–text)}
.tx-item.income .tx-amt{color:var(–income)}
.tx-date-lbl{
font-size:11px;color:var(–text3);letter-spacing:.7px;
padding:11px 4px 5px;font-family:var(–font-mono);
}

/* ── FAB ── */
.fab{
position:fixed;
bottom:calc(var(–tab-h) + var(–safe-bot) + 14px);
right:calc(50% - 215px + 14px);
width:54px;height:54px;border-radius:16px;
background:var(–accent);border:none;color:#fff;
font-size:22px;cursor:pointer;
box-shadow:0 6px 20px rgba(181,96,26,.35);
display:flex;align-items:center;justify-content:center;
transition:all .2s;z-index:100;
}
.fab:active{transform:scale(.91)}

/* ══════════════════════════════════════
BUDGET VS ACTUAL TABLE
══════════════════════════════════════ */
.bvsa-table{width:100%;border-collapse:collapse;font-size:11.5px;table-layout:fixed}
.bvsa-table th{
padding:7px 6px;color:var(–text3);font-weight:600;
font-family:var(–font-sans);font-size:9.5px;letter-spacing:.5px;
text-transform:uppercase;border-bottom:1.5px solid var(–border2);
text-align:right;background:var(–bg2);white-space:nowrap;overflow:hidden;
}
.bvsa-table th:first-child{text-align:left}
.bvsa-table th:nth-child(1){width:28%}
.bvsa-table th:nth-child(2){width:18%}
.bvsa-table th:nth-child(3){width:18%}
.bvsa-table th:nth-child(4){width:36%}
.bvsa-table td{
padding:8px 6px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11px;
text-align:right;vertical-align:middle;
}
.bvsa-table td:first-child{text-align:left}
.bvsa-table tr:last-child td{border-bottom:none}
.bvsa-cat-name{
font-family:var(–font-sans);font-size:12px;font-weight:500;
display:flex;align-items:center;gap:5px;white-space:nowrap;
}
.bvsa-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.bvsa-over{color:var(–over)}
.bvsa-under{color:var(–under)}
/* Dev cell: two lines - amount on top, % below */
.dev-cell{display:flex;flex-direction:column;align-items:flex-end;gap:1px}
.dev-amt{font-size:11px;font-weight:600;font-family:var(–font-mono);white-space:nowrap}
.dev-pct{font-size:10px;font-family:var(–font-mono);opacity:.8;white-space:nowrap}
.dev-cell.over .dev-amt,.dev-cell.over .dev-pct{color:var(–over)}
.dev-cell.under .dev-amt,.dev-cell.under .dev-pct{color:var(–under)}
.dev-cell.zero .dev-amt,.dev-cell.zero .dev-pct{color:var(–text3)}
.bvsa-total-row td{
font-weight:700;border-top:1.5px solid var(–border2);
background:var(–bg2);font-family:var(–font-mono);font-size:11px;
border-bottom:none;
}

/* ── Budget edit ── */
.budget-edit-row{
display:flex;align-items:center;gap:10px;
padding:10px 0;border-bottom:1px solid var(–border);
}
.budget-edit-row:last-of-type{border-bottom:none}
.budget-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.budget-edit-label{flex:1;font-size:13px;font-weight:500;color:var(–text)}
.budget-input{
width:100px;background:var(–bg3);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:8px 10px;outline:none;text-align:right;
user-select:text;-webkit-user-select:text;
}
.budget-input:focus{border-color:var(–accent)}

/* ══════════════════════════════════════
LINE CHART — 6-MONTH TREND
══════════════════════════════════════ */
.line-chart-wrap{padding:4px 0 8px;overflow:hidden}
.line-chart-svg{width:100%;display:block}
.line-chart-legend{
display:flex;gap:14px;padding:4px 4px 0;flex-wrap:wrap;
}
.lc-legend-item{
display:flex;align-items:center;gap:5px;
font-size:11px;color:var(–text2);font-family:var(–font-sans);
}
.lc-legend-dot{width:10px;height:3px;border-radius:2px;flex-shrink:0}

/* ══════════════════════════════════════
NET POSITION + YTD TABLE
══════════════════════════════════════ */
.net-tbl{width:100%;border-collapse:collapse;font-size:12px}
.net-tbl th{
padding:7px 9px;color:var(–text3);font-size:10px;
font-weight:600;letter-spacing:.5px;text-transform:uppercase;
border-bottom:1.5px solid var(–border2);text-align:right;
font-family:var(–font-sans);background:var(–bg2);
}
.net-tbl th:first-child{text-align:left}
.net-tbl td{
padding:9px;border-bottom:1px solid var(–border);
font-family:var(–font-mono);font-size:11.5px;text-align:right;
}
.net-tbl td:first-child{text-align:left;font-family:var(–font-sans);font-size:12px;font-weight:500}
.net-tbl tr:last-child td{border-bottom:none}
.net-tbl .on-row td{font-weight:700;background:rgba(181,96,26,.05)}
.pos{color:var(–positive)}
.neg{color:var(–negative)}

/* ── Analytics bar ── */
.bar-row{display:flex;align-items:center;gap:9px;margin-bottom:7px}
.bar-lbl{font-size:11.5px;width:95px;flex-shrink:0;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar-track{flex:1;height:7px;background:var(–bg3);border-radius:4px;overflow:hidden}
.bar-fill{height:100%;border-radius:4px;transition:width .5s cubic-bezier(.34,1.56,.64,1)}
.bar-val{font-family:var(–font-mono);font-size:11px;color:var(–text2);width:60px;text-align:right;flex-shrink:0}

/* ── Donut ── */
.donut-wrap{flex-shrink:0;position:relative;width:90px;height:90px}
.donut-wrap svg{width:90px;height:90px}
.donut-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.donut-ctr-val{font-family:var(–font-mono);font-size:12px;font-weight:500;color:var(–text)}
.donut-section{display:flex;align-items:center;gap:14px;padding:10px 0}
.donut-legend{flex:1;display:flex;flex-direction:column;gap:5px}
.lg-row{display:flex;align-items:center;gap:7px;font-size:11.5px}
.lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.lg-lbl{flex:1;color:var(–text2)}
.lg-pct{font-family:var(–font-mono);font-size:11px;color:var(–text3)}

/* ══════════════════════════════════════
BOTTOM SHEET
══════════════════════════════════════ */
.overlay{position:fixed;inset:0;background:rgba(45,36,23,.55);z-index:200;opacity:0;pointer-events:none;transition:opacity .28s;backdrop-filter:blur(3px)}
.overlay.on{opacity:1;pointer-events:all}
.sheet{
position:fixed;bottom:0;left:50%;
transform:translateX(-50%) translateY(100%);
width:100%;max-width:430px;
background:var(–bg-card);
border-radius:22px 22px 0 0;
border:1px solid var(–border2);border-bottom:none;
z-index:201;
transition:transform .32s cubic-bezier(.32,.72,0,1);
max-height:93vh;display:flex;flex-direction:column;
padding-bottom:var(–safe-bot);
}
.sheet.on{transform:translateX(-50%) translateY(0)}
.sheet-handle{width:34px;height:4px;background:var(–bg4);border-radius:2px;margin:11px auto 0;flex-shrink:0}
.sheet-hdr{
padding:15px 18px 11px;display:flex;align-items:center;
justify-content:space-between;flex-shrink:0;
border-bottom:1px solid var(–border);
}
.sheet-ttl{font-family:var(–font-serif);font-size:17px;font-weight:700;color:var(–text)}
.sheet-x{
width:27px;height:27px;border-radius:50%;
background:var(–bg3);border:1px solid var(–border);
color:var(–text2);font-size:13px;cursor:pointer;
display:flex;align-items:center;justify-content:center;
transition:all .18s;
}
.sheet-x:active{transform:scale(.88)}
.sheet-body{flex:1;overflow-y:auto;padding:15px 18px;-webkit-overflow-scrolling:touch}

/* ── Forms ── */
.fg{margin-bottom:15px}
.flbl{
font-size:10.5px;color:var(–text3);letter-spacing:1px;
text-transform:uppercase;margin-bottom:6px;display:block;
font-family:var(–font-mono);
}
.finput,.fselect{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-sans);font-size:15px;
padding:11px 13px;outline:none;
-webkit-appearance:none;appearance:none;
transition:border-color .2s;
user-select:text;-webkit-user-select:text;
}
.finput:focus,.fselect:focus{border-color:var(–accent)}
.finput::placeholder{color:var(–text3)}
.fselect{
cursor:pointer;
background-image:url(“data:image/svg+xml,%3Csvg xmlns=‘http://www.w3.org/2000/svg’ width=‘11’ height=‘7’%3E%3Cpath d=‘M1 1l4.5 4.5L10 1’ stroke=’%239c8a73’ stroke-width=‘1.5’ fill=‘none’ stroke-linecap=‘round’/%3E%3C/svg%3E”);
background-repeat:no-repeat;background-position:right 12px center;
padding-right:32px;
}
.famt-wrap{
display:flex;align-items:center;
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);overflow:hidden;
transition:border-color .2s;
}
.famt-wrap:focus-within{border-color:var(–accent)}
.famt-cur{padding:11px 8px 11px 13px;font-family:var(–font-mono);font-size:14px;color:var(–text3);flex-shrink:0}
.famt-inp{
flex:1;background:none;border:none;color:var(–text);
font-family:var(–font-mono);font-size:19px;font-weight:500;
padding:9px 13px 9px 0;outline:none;
letter-spacing:-.5px;user-select:text;-webkit-user-select:text;
}
.famt-inp::placeholder{color:var(–text3);font-size:19px}

/* ── Type pills ── */
.type-pills{display:flex;gap:7px;flex-wrap:wrap}
.tpill{
padding:7px 13px;border-radius:18px;font-size:12.5px;font-weight:500;
border:1.5px solid;cursor:pointer;transition:all .16s;
display:flex;align-items:center;gap:4px;font-family:var(–font-sans);
}
.tpill:active{transform:scale(.94)}
.tpill[data-t=“needs”]{border-color:var(–needs);color:var(–needs)}
.tpill[data-t=“wants”]{border-color:var(–wants);color:var(–wants)}
.tpill[data-t=“culture”]{border-color:var(–culture);color:var(–culture)}
.tpill[data-t=“unexpected”]{border-color:var(–unexpected);color:var(–unexpected)}
.tpill.on[data-t=“needs”]{background:var(–needs);color:#fff}
.tpill.on[data-t=“wants”]{background:var(–wants);color:#fff}
.tpill.on[data-t=“culture”]{background:var(–culture);color:#fff}
.tpill.on[data-t=“unexpected”]{background:var(–unexpected);color:#fff}

/* ── Calendar ── */
.date-btn{
width:100%;background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius-sm);color:var(–text);
font-family:var(–font-mono);font-size:14px;
padding:11px 13px;cursor:pointer;text-align:left;
display:flex;align-items:center;gap:9px;transition:border-color .2s;
}
.date-btn:active{border-color:var(–accent)}
.cal-pop{
background:var(–bg2);border:1px solid var(–border2);
border-radius:var(–radius);padding:12px 10px;margin-top:7px;display:none;
width:100%;
}
.cal-pop.on{display:block}
.cal-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-nav{
width:30px;height:30px;border-radius:7px;background:var(–bg3);
border:1px solid var(–border);color:var(–text);font-size:15px;
cursor:pointer;display:flex;align-items:center;justify-content:center;
transition:all .13s;
}
.cal-nav:active{transform:scale(.88)}
.cal-my{font-family:var(–font-serif);font-size:15px;font-weight:700;color:var(–text)}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:32px;gap:2px}
.cal-dn{text-align:center;font-size:9px;color:var(–text3);letter-spacing:.3px;height:22px;display:flex;align-items:center;justify-content:center;font-family:var(–font-mono)}
.cal-d{
width:100%;height:32px;display:flex;align-items:center;justify-content:center;
font-size:12px;border-radius:6px;cursor:pointer;
transition:all .13s;color:var(–text);line-height:1;
}
.cal-d:not(.empty):hover{background:var(–bg3)}
.cal-d.today{color:var(–accent);font-weight:700}
.cal-d.sel{background:var(–accent);color:#fff;font-weight:700}
.cal-d.empty{pointer-events:none}
.cal-d:active:not(.empty){transform:scale(.88)}

/* ── Buttons ── */
.btn{
width:100%;padding:14px;border-radius:var(–radius-sm);
background:var(–accent);border:none;color:#fff;
font-family:var(–font-sans);font-size:15px;font-weight:600;
cursor:pointer;transition:all .18s;margin-top:4px;
}
.btn:active{transform:scale(.97);opacity:.92}
.btn.inc{background:var(–income);color:#fff}
.btn.danger{
background:rgba(176,58,46,.1);color:var(–negative);
border:1px solid rgba(176,58,46,.25);margin-top:9px;
}
.edit-banner{
background:rgba(181,96,26,.08);border:1px solid rgba(181,96,26,.2);
border-radius:var(–radius-sm);padding:8px 11px;margin-bottom:12px;
font-size:12px;color:var(–accent);display:flex;align-items:center;gap:7px;
}

/* ── Category manage ── */
.cm-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid var(–border)}
.cm-row:last-of-type{border-bottom:none}
.cm-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cm-name{font-size:13px;font-weight:500;color:var(–text)}
.cm-type{font-size:10.5px;color:var(–text3);margin-top:1px}
.cm-del{width:27px;height:27px;border-radius:7px;background:rgba(176,58,46,.1);border:none;color:var(–negative);font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .18s}
.cm-del:active{transform:scale(.88)}
.add-row{display:flex;gap:7px;margin-top:13px;padding-top:13px;border-top:1px solid var(–border)}
.add-inp{flex:1;background:var(–bg2);border:1px solid var(–border2);border-radius:var(–radius-sm);color:var(–text);font-family:var(–font-sans);font-size:13.5px;padding:9px 11px;outline:none;user-select:text;-webkit-user-select:text}
.add-inp:focus{border-color:var(–accent)}
.add-btn{padding:9px 13px;background:var(–accent);border:none;border-radius:var(–radius-sm);color:#fff;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .18s}
.add-btn:active{transform:scale(.94)}
.add-btn.inc{background:var(–income)}

/* ── Settings ── */
.si{display:flex;align-items:center;gap:13px;padding:13px 15px;cursor:pointer;border-bottom:1px solid var(–border);transition:background .13s}
.si:last-child{border-bottom:none}
.si:active{background:var(–bg3)}
.si-ico{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.si-text{flex:1}
.si-title{font-size:13.5px;font-weight:500;color:var(–text)}
.si-sub{font-size:11.5px;color:var(–text3);margin-top:1px}
.si-arr{color:var(–text3);font-size:14px}

/* ── Toast ── */
.toast{
position:fixed;
top:calc(var(–header-h) + var(–safe-top) + 8px);
left:50%;transform:translateX(-50%) translateY(-18px);
background:var(–text);border:none;border-radius:18px;
padding:9px 18px;font-size:12.5px;font-weight:500;
z-index:400;opacity:0;transition:all .28s;
pointer-events:none;white-space:nowrap;max-width:88vw;
color:var(–text-inv);
}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.ok{background:var(–positive)}
.toast.err{background:var(–negative)}
.toast.inf{background:var(–gold)}

/* ── Confirm dialog ── */
.confirm{position:fixed;inset:0;z-index:500;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;opacity:0;transition:opacity .22s}
.confirm.on{pointer-events:all;opacity:1}
.confirm-bg{position:absolute;inset:0;background:rgba(45,36,23,.6);backdrop-filter:blur(3px)}
.confirm-box{
position:relative;background:var(–bg-card);
border:1px solid var(–border2);border-radius:20px 20px 0 0;
width:100%;max-width:430px;
padding:22px 18px calc(18px + var(–safe-bot));
transform:translateY(100%);transition:transform .28s cubic-bezier(.32,.72,0,1);
}
.confirm.on .confirm-box{transform:translateY(0)}
.confirm-title{font-family:var(–font-serif);font-size:16px;font-weight:700;color:var(–text);margin-bottom:6px}
.confirm-text{font-size:13px;color:var(–text2);line-height:1.5;margin-bottom:18px}
.confirm-acts{display:flex;gap:9px}
.cbn{flex:1;padding:13px;border-radius:var(–radius-sm);border:none;font-size:13.5px;font-weight:600;cursor:pointer;font-family:var(–font-sans);transition:all .18s}
.cbn:active{transform:scale(.96)}
.cbn-cancel{background:var(–bg3);color:var(–text2)}
.cbn-del{background:rgba(176,58,46,.1);color:var(–negative);border:1px solid rgba(176,58,46,.25)}

/* ── Import ── */
.import-toggle{display:flex;gap:7px;margin-bottom:13px}
.itbtn{flex:1;padding:9px;border-radius:var(–radius-sm);border:1.5px solid var(–border2);background:none;color:var(–text2);font-size:12.5px;font-weight:500;cursor:pointer;transition:all .18s;font-family:var(–font-sans)}
.itbtn.on-exp{border-color:var(–wants);color:var(–wants);background:var(–wants-bg)}
.itbtn.on-inc{border-color:var(–income);color:var(–income);background:var(–income-bg)}
.upload-zone{
border:2px dashed var(–border2);border-radius:var(–radius);
padding:26px 16px;text-align:center;cursor:pointer;
transition:all .18s;margin-bottom:13px;
}
.upload-zone:active,.upload-zone.hover{border-color:var(–accent);background:rgba(181,96,26,.04)}
.uz-ico{font-size:28px;margin-bottom:8px}
.uz-txt{font-size:13.5px;color:var(–text2);line-height:1.5}
.uz-sub{font-size:11px;color:var(–text3);margin-top:5px}
.col-map-row{display:flex;align-items:center;gap:8px;margin-bottom:7px}
.cml{font-size:12px;color:var(–text2);width:85px;flex-shrink:0}
.csel{
flex:1;background:var(–bg2);border:1px solid var(–border2);
border-radius:8px;color:var(–text);font-size:12.5px;
padding:6px 9px;outline:none;-webkit-appearance:none;appearance:none;
user-select:text;-webkit-user-select:text;
}
.csel:focus{border-color:var(–accent)}
.prev-box{
background:var(–bg2);border:1px solid var(–border);
border-radius:var(–radius-sm);padding:11px 13px;
margin-bottom:11px;display:none;
}
.prev-box.on{display:block}
.prev-title{font-size:11px;font-weight:600;margin-bottom:7px;color:var(–text2);letter-spacing:.5px;text-transform:uppercase;font-family:var(–font-sans)}
.prev-row{display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px solid var(–border);font-size:11.5px}
.prev-row:last-child{border-bottom:none}
.prev-dt{font-family:var(–font-mono);color:var(–text3);flex-shrink:0;width:75px;font-size:11px}
.prev-desc{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(–text)}
.prev-amt{font-family:var(–font-mono);font-weight:500;flex-shrink:0}
.prev-amt.exp-a{color:var(–wants)}
.prev-amt.inc-a{color:var(–income)}
.prev-stats{display:flex;gap:14px;margin-top:9px;padding-top:9px;border-top:1px solid var(–border)}
.pstat{flex:1;text-align:center}
.pstat-v{font-family:var(–font-mono);font-size:15px;font-weight:600;color:var(–text)}
.pstat-l{font-size:10px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}

/* Empty state */
.empty{text-align:center;padding:44px 18px;color:var(–text3)}
.empty-ico{font-size:36px;margin-bottom:10px}
.empty-txt{font-size:13.5px;line-height:1.5}

/* ── Analytics controls ── */
.analytics-ctrl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ac-toggle{display:flex;background:var(–bg3);border:1px solid var(–border);border-radius:8px;padding:2px;gap:2px}
.ac-btn{padding:6px 12px;border-radius:6px;border:none;background:none;color:var(–text2);font-size:12px;font-weight:500;cursor:pointer;font-family:var(–font-sans);transition:all .18s;white-space:nowrap}
.ac-btn.active{background:var(–bg-card);color:var(–text);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.ac-stat-card{background:var(–bg-card);border:1px solid var(–border);border-radius:var(–radius-sm);padding:10px 8px;text-align:center}
.ac-stat-lbl{font-size:9.5px;color:var(–text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px;font-family:var(–font-sans)}
.ac-stat-val{font-family:var(–font-mono);font-size:13px;font-weight:600;color:var(–text)}
.ac-stat-val.pos{color:var(–positive)}
.ac-stat-val.neg{color:var(–negative)}

/* ── Pie chart ── */
.pie-section{display:flex;align-items:center;gap:14px}
.pie-wrap{position:relative;flex-shrink:0;width:120px;height:120px}
.pie-ctr{
position:absolute;inset:0;display:flex;flex-direction:column;
align-items:center;justify-content:center;pointer-events:none;
text-align:center;padding:24px;
}
.pie-ctr-amt{font-family:var(–font-mono);font-size:11px;font-weight:600;color:var(–text);line-height:1.3}
.pie-ctr-lbl{font-size:9px;color:var(–text3);text-transform:uppercase;letter-spacing:.5px;margin-top:2px;font-family:var(–font-sans)}
.pie-legend{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.pie-lg-row{display:flex;align-items:center;gap:6px;font-size:11px;min-width:0}
.pie-lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.pie-lg-name{flex:1;color:var(–text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
.pie-lg-pct{font-family:var(–font-mono);font-size:10.5px;color:var(–text3);flex-shrink:0}
.pie-lg-amt{font-family:var(–font-mono);font-size:10px;color:var(–text3);flex-shrink:0;margin-left:2px}

/* ── BVA bar+line chart ── */
.lc-legend-wrap{display:flex;gap:12px;padding:6px 2px 0;flex-wrap:wrap}
.lc-legend-item{display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(–text2);font-family:var(–font-sans)}
.lc-leg-bar{width:10px;height:8px;border-radius:2px;flex-shrink:0}
.lc-leg-line{width:14px;height:0;border-top:2px dashed currentColor;flex-shrink:0}
</style>

</head>
<body>
<div id="app">

  <!-- HEADER -->

  <div class="header">
    <div class="header-title">家計簿 <em>Kakeibo</em></div>
    <div class="header-pill" id="hdrPill" onclick="goToday()">●</div>
  </div>

  <!-- CONTENT -->

  <div class="content-area" id="contentArea">

```
<!-- ══ PAGE: JOURNAL ══ -->
<div class="page active" id="pg-journal">
  <!-- Hero net position -->
  <div class="hero" id="heroCard">
    <div class="hero-eyebrow">Net Position · <span id="heroLbl">—</span></div>
    <div class="hero-net" id="heroNet">S$ 0.00</div>
    <div class="hero-row">
      <div class="hero-item"><div class="hero-item-lbl">Income</div><div class="hero-item-val g" id="heroInc">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Expenses</div><div class="hero-item-val r" id="heroExp">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Net</div><div class="hero-item-val b" id="heroYTD">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Exp</div><div class="hero-item-val r" id="heroYTDExp">0.00</div></div>
    </div>
  </div>

  <div class="month-scroll" id="mScroll"></div>

  <!-- Kakeibo cards -->
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Kakeibo Breakdown</div>
    <div class="kk-grid">
      <div class="kk-card needs"><div class="kk-lbl">🏠 Needs</div><div class="kk-amt" id="kkNeeds">0.00</div><div class="kk-sub" id="kkNeedsCt">0 items</div></div>
      <div class="kk-card wants"><div class="kk-lbl">✨ Wants</div><div class="kk-amt" id="kkWants">0.00</div><div class="kk-sub" id="kkWantsCt">0 items</div></div>
      <div class="kk-card culture"><div class="kk-lbl">📚 Culture</div><div class="kk-amt" id="kkCulture">0.00</div><div class="kk-sub" id="kkCultureCt">0 items</div></div>
      <div class="kk-card unexpected"><div class="kk-lbl">⚡ Unexpected</div><div class="kk-amt" id="kkUnexp">0.00</div><div class="kk-sub" id="kkUnexpCt">0 items</div></div>
    </div>
  </div>

  <!-- Transactions -->
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Transactions <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px;letter-spacing:.3px">Tap=edit · Swipe=delete</span></div>
    <div style="padding:0 0" id="txList"></div>
  </div>
</div>

<!-- ══ PAGE: BUDGET ══ -->
<div class="page" id="pg-budget">
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Budget vs Actual</div>
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <div class="mchip on" id="bvMonthChip" onclick="openBudgetMonthPicker()">— Month —</div>
      <div class="mchip" onclick="openSheet('budgetEditSheet')" style="background:var(--wants-bg);border-color:var(--wants);color:var(--wants)">✏️ Set Budget</div>
    </div>
    <div class="card">
      <table class="bvsa-table" id="bvsaTable">
        <thead><tr>
          <th>Category</th>
          <th>Budget</th>
          <th>Actual</th>
          <th>Deviation</th>
        </tr></thead>
        <tbody id="bvsaTbody"></tbody>
      </table>
    </div>
  </div>

  <!-- Bar+Line Budget vs Actual Chart -->
  <div class="sec" style="padding-top:16px;padding-bottom:76px">
    <div class="sec-title">Budget vs Actual — Monthly</div>
    <div class="card" style="padding:14px 12px 10px">
      <div id="bvaChartWrap">
        <svg id="bvaSvg" width="100%" style="display:block;overflow:visible"></svg>
        <div class="lc-legend-wrap" id="bvaLegend"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: ANALYTICS ══ -->
<div class="page" id="pg-analytics">
  <!-- Range selector -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Select Period</div>
    <div class="analytics-ctrl">
      <div class="ac-toggle">
        <button class="ac-btn active" id="acMonthly" onclick="setAcMode('monthly')">Monthly</button>
        <button class="ac-btn" id="acAccum" onclick="setAcMode('accum')">Accumulated</button>
      </div>
      <select class="fselect" id="acFromSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px"></select>
      <select class="fselect" id="acToSel" style="font-size:12px;padding:7px 28px 7px 9px;width:auto;min-width:100px;display:none"></select>
    </div>
  </div>

  <!-- Summary row -->
  <div class="sec" style="padding-top:10px">
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
      <div class="ac-stat-card"><div class="ac-stat-lbl">Income</div><div class="ac-stat-val pos" id="acInc">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Expenses</div><div class="ac-stat-val neg" id="acExp">0.00</div></div>
      <div class="ac-stat-card"><div class="ac-stat-lbl">Net</div><div class="ac-stat-val" id="acNet">0.00</div></div>
    </div>
  </div>

  <!-- Expense pie -->
  <div class="sec" style="padding-top:14px">
    <div class="sec-title">Expense Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="expPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="expPieSvg"></svg>
          <div class="pie-ctr" id="expPieCtr"></div>
        </div>
        <div class="pie-legend" id="expPieLgnd"></div>
      </div>
    </div>
  </div>

  <!-- Income pie -->
  <div class="sec" style="padding-top:14px;padding-bottom:76px">
    <div class="sec-title">Income Breakdown</div>
    <div class="card" style="padding:14px">
      <div class="pie-section">
        <div class="pie-wrap" id="incPieWrap">
          <svg viewBox="0 0 120 120" width="120" height="120" id="incPieSvg"></svg>
          <div class="pie-ctr" id="incPieCtr"></div>
        </div>
        <div class="pie-legend" id="incPieLgnd"></div>
      </div>
    </div>
  </div>
</div>

<!-- ══ PAGE: INCOME ══ -->
<div class="page" id="pg-income">
  <div class="hero" style="background:linear-gradient(135deg,#1a3328 0%,#1e3d2f 100%);border-color:rgba(46,125,85,.25)">
    <div class="hero-eyebrow" style="color:rgba(126,232,168,.5)">Total Income · <span id="incLbl">—</span></div>
    <div class="hero-net pos" id="heroIncTotal">S$ 0.00</div>
    <div class="hero-row" style="border-color:rgba(126,232,168,.12)">
      <div class="hero-item"><div class="hero-item-lbl">Active</div><div class="hero-item-val g" id="heroActive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">Passive</div><div class="hero-item-val b" id="heroPassive">0.00</div></div>
      <div class="hero-item"><div class="hero-item-lbl">YTD Total</div><div class="hero-item-val g" id="heroIncYTD">0.00</div></div>
    </div>
  </div>
  <div class="month-scroll" id="incMScroll"></div>
  <div class="sec" style="padding-top:10px">
    <div class="sec-title">Income by Category</div>
    <div class="card" style="padding:13px 12px"><div id="incBars"></div></div>
  </div>
  <div class="sec" style="padding-top:15px;padding-bottom:76px">
    <div class="sec-title">Income Entries <span style="font-size:10px;color:var(--text3);font-family:var(--font-mono);margin-left:4px">Tap=edit · Swipe=delete</span></div>
    <div id="incTxList"></div>
  </div>
</div>

<!-- ══ PAGE: SETTINGS ══ -->
<div class="page" id="pg-settings">
  <div class="sec"><div class="sec-title" style="padding-top:8px">Manage</div></div>
  <div class="card" style="margin:0 16px">
    <div class="si" onclick="openSheet('catSheet')"><div class="si-ico" style="background:var(--wants-bg)">✏️</div><div class="si-text"><div class="si-title">Expense Categories</div><div class="si-sub">Add, remove, assign Kakeibo type</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('incCatSheet')"><div class="si-ico" style="background:var(--income-bg)">💼</div><div class="si-text"><div class="si-title">Income Categories</div><div class="si-sub">Active vs passive</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('budgetEditSheet')"><div class="si-ico" style="background:var(--unexpected-bg)">🎯</div><div class="si-text"><div class="si-title">Monthly Budgets</div><div class="si-sub">Set Kakeibo category budgets</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="openSheet('importSheet')"><div class="si-ico" style="background:var(--culture-bg)">📂</div><div class="si-text"><div class="si-title">Import Statement</div><div class="si-sub">Upload CSV / Excel bank statement</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="pullDividends()"><div class="si-ico" style="background:var(--passive-bg)">📈</div><div class="si-text"><div class="si-title">Pull Dividends</div><div class="si-sub">Import from InvestTracker dividend data</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="exportData()"><div class="si-ico" style="background:var(--bg3)">📤</div><div class="si-text"><div class="si-title">Export Backup</div><div class="si-sub">Download JSON backup</div></div><div class="si-arr">›</div></div>
    <div class="si" onclick="importBackupPrompt()"><div class="si-ico" style="background:var(--bg3)">📥</div><div class="si-text"><div class="si-title">Restore Backup</div><div class="si-sub">Restore from JSON file</div></div><div class="si-arr">›</div></div>
  </div>
  <div class="sec" style="margin-top:18px">
    <div class="sec-title">Kakeibo Philosophy</div>
    <div class="card" style="margin:0;padding:13px 14px">
      <div style="display:flex;flex-direction:column;gap:9px;font-size:13px">
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--needs);margin-top:4px;flex-shrink:0"></div><div><strong>🏠 Needs</strong> — Rent, utilities, groceries, transport</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--wants);margin-top:4px;flex-shrink:0"></div><div><strong>✨ Wants</strong> — Dining out, shopping, entertainment</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--culture);margin-top:4px;flex-shrink:0"></div><div><strong>📚 Culture</strong> — Education, self-care, growth</div></div>
        <div style="display:flex;gap:9px;align-items:flex-start"><div style="width:9px;height:9px;border-radius:50%;background:var(--unexpected);margin-top:4px;flex-shrink:0"></div><div><strong>⚡ Unexpected</strong> — Tax, repairs, medical</div></div>
      </div>
    </div>
  </div>
  <div style="text-align:center;padding:20px;font-family:var(--font-serif);font-style:italic;font-size:12px;color:var(--text3)">家計簿 · Your personal money journal</div>
</div>
```

  </div><!-- /content-area -->

  <!-- TAB BAR -->

  <div class="tab-bar">
    <div class="tab-item active" id="tab-journal" onclick="goTab('journal')"><div class="tab-icon">📔</div><div class="tab-label">Journal</div></div>
    <div class="tab-item" id="tab-budget" onclick="goTab('budget')"><div class="tab-icon">🎯</div><div class="tab-label">Budget</div></div>
    <div class="tab-item" id="tab-analytics" onclick="goTab('analytics')"><div class="tab-icon">📊</div><div class="tab-label">Analytics</div></div>
    <div class="tab-item" id="tab-income" onclick="goTab('income')"><div class="tab-icon">💰</div><div class="tab-label">Income</div></div>
    <div class="tab-item" id="tab-settings" onclick="goTab('settings')"><div class="tab-icon">⚙️</div><div class="tab-label">More</div></div>
  </div>
</div>

<!-- FAB -->

<button class="fab" id="fab" onclick="fabTap()">＋</button>

<!-- TOAST -->

<div class="toast" id="toast"></div>
<!-- OVERLAY -->
<div class="overlay" id="overlay" onclick="closeAll()"></div>

<!-- CONFIRM DIALOG -->

<div class="confirm" id="confirmDlg">
  <div class="confirm-bg" onclick="closeConfirm()"></div>
  <div class="confirm-box">
    <div class="confirm-title" id="cfTitle">Delete entry?</div>
    <div class="confirm-text" id="cfText">This action cannot be undone.</div>
    <div class="confirm-acts">
      <button class="cbn cbn-cancel" onclick="closeConfirm()">Cancel</button>
      <button class="cbn cbn-del" id="cfOkBtn">Delete</button>
    </div>
  </div>
</div>

<!-- ── ADD/EDIT EXPENSE SHEET ── -->

<div class="sheet" id="expSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="expSheetTtl">Add Expense</div>
    <button class="sheet-x" onclick="closeSheet('expSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="expBanner" style="display:none">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('expCal')"><span>📅</span><span id="expDateTxt">Today</span></button>
      <div class="cal-pop" id="expCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur">S$</div><input class="famt-inp" id="expAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="expCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Kakeibo Type</label>
      <div class="type-pills" id="expPills">
        <div class="tpill" data-t="needs" onclick="pickType(this,'needs')">🏠 Needs</div>
        <div class="tpill" data-t="wants" onclick="pickType(this,'wants')">✨ Wants</div>
        <div class="tpill" data-t="culture" onclick="pickType(this,'culture')">📚 Culture</div>
        <div class="tpill" data-t="unexpected" onclick="pickType(this,'unexpected')">⚡ Unexpected</div>
      </div>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="expNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn" id="expSaveBtn" onclick="saveExp()">Save Expense</button>
    <button class="btn danger" id="expDelBtn" style="display:none" onclick="delExp()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── ADD/EDIT INCOME SHEET ── -->

<div class="sheet" id="incSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl" id="incSheetTtl" style="color:var(--income)">Add Income</div>
    <button class="sheet-x" onclick="closeSheet('incSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="edit-banner" id="incBanner" style="display:none;border-color:rgba(46,125,85,.25);background:var(--income-bg);color:var(--income)">✏️ Editing — make changes and save</div>
    <div class="fg"><label class="flbl">📅 Date</label>
      <button class="date-btn" onclick="toggleCal('incCal')"><span>📅</span><span id="incDateTxt">Today</span></button>
      <div class="cal-pop" id="incCal"></div>
    </div>
    <div class="fg"><label class="flbl">S$ Amount</label>
      <div class="famt-wrap"><div class="famt-cur" style="color:var(--income)">S$</div><input class="famt-inp" id="incAmt" type="number" inputmode="decimal" placeholder="0.00" step="0.01" style="color:var(--income)"/></div>
    </div>
    <div class="fg"><label class="flbl">Category</label>
      <select class="fselect" id="incCat"><option value="">Select…</option></select>
    </div>
    <div class="fg"><label class="flbl">Income Type</label>
      <select class="fselect" id="incType"><option value="active">Active Income</option><option value="passive">Passive Income</option></select>
    </div>
    <div class="fg"><label class="flbl">Notes (optional)</label>
      <input class="finput" id="incNote" type="text" placeholder="Add a note…"/>
    </div>
    <button class="btn inc" id="incSaveBtn" onclick="saveInc()">Save Income</button>
    <button class="btn danger" id="incDelBtn" style="display:none" onclick="delInc()">🗑 Delete Entry</button>
  </div>
</div>

<!-- ── BUDGET EDIT SHEET ── -->

<div class="sheet" id="budgetEditSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr">
    <div class="sheet-ttl">🎯 Set Budget</div>
    <button class="sheet-x" onclick="closeSheet('budgetEditSheet')">✕</button>
  </div>
  <div class="sheet-body">
    <div class="fg">
      <label class="flbl">Month</label>
      <select class="fselect" id="budgetMonthSel"></select>
    </div>
    <p style="font-size:12.5px;color:var(--text2);margin-bottom:12px;line-height:1.5">Set spending limit per Kakeibo category for the selected month.</p>
    <div id="budgetEditBody"></div>
    <button class="btn" style="margin-top:14px" onclick="saveBudgets()">Save Budget</button>
  </div>
</div>

<!-- ── EXPENSE CATEGORIES SHEET ── -->

<div class="sheet" id="catSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Expense Categories</div><button class="sheet-x" onclick="closeSheet('catSheet')">✕</button></div>
  <div class="sheet-body" id="catBody"></div>
</div>

<!-- ── INCOME CATEGORIES SHEET ── -->

<div class="sheet" id="incCatSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--income)">Income Categories</div><button class="sheet-x" onclick="closeSheet('incCatSheet')">✕</button></div>
  <div class="sheet-body" id="incCatBody"></div>
</div>

<!-- ── IMPORT SHEET ── -->

<div class="sheet" id="importSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl">Import Statement</div><button class="sheet-x" onclick="closeSheet('importSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Upload a CSV or Excel (.xlsx) bank statement. Map columns, then import.</p>
    <div class="import-toggle">
      <button class="itbtn on-exp" id="itExp" onclick="setImpType('expense')">💸 Expenses</button>
      <button class="itbtn" id="itInc" onclick="setImpType('income')">💰 Income</button>
    </div>
    <div class="upload-zone" id="upZone" onclick="document.getElementById('stmtFile').click()"
         ondragover="event.preventDefault();this.classList.add('hover')"
         ondragleave="this.classList.remove('hover')"
         ondrop="handleDrop(event)">
      <div class="uz-ico">📄</div>
      <div class="uz-txt">Tap to choose file<br><span style="color:var(--text3)">or drag & drop</span></div>
      <div class="uz-sub">CSV · Excel (.xlsx) · DBS · OCBC · UOB</div>
    </div>
    <div id="colMapSec" style="display:none">
      <div class="sec-title" style="padding:0 0 9px">Map Columns</div>
      <div class="col-map-row"><div class="cml">📅 Date</div><select class="csel" id="mDate"></select></div>
      <div class="col-map-row"><div class="cml">📝 Description</div><select class="csel" id="mDesc"></select></div>
      <div class="col-map-row"><div class="cml">💵 Amount</div><select class="csel" id="mAmt"></select></div>
      <div class="col-map-row"><div class="cml">🏷 Category</div><select class="csel" id="mCat"><option value="">(auto)</option></select></div>
      <div class="prev-box" id="prevBox">
        <div class="prev-title">Preview <span id="prevCt"></span></div>
        <div id="prevRows"></div>
        <div class="prev-stats">
          <div class="pstat"><div class="pstat-v" id="statR">—</div><div class="pstat-l">Rows</div></div>
          <div class="pstat"><div class="pstat-v" id="statT">—</div><div class="pstat-l">Total S$</div></div>
          <div class="pstat"><div class="pstat-v" id="statD">—</div><div class="pstat-l">Skipped</div></div>
        </div>
      </div>
      <div class="fg"><label class="flbl">Default Category</label><select class="fselect" id="impDefCat"></select></div>
      <button class="btn" onclick="doImport()">Import Entries</button>
    </div>
  </div>
</div>

<!-- ── DIVIDEND PULL SHEET ── -->

<div class="sheet" id="divSheet">
  <div class="sheet-handle"></div>
  <div class="sheet-hdr"><div class="sheet-ttl" style="color:var(--passive)">📈 Pull Dividends</div><button class="sheet-x" onclick="closeSheet('divSheet')">✕</button></div>
  <div class="sheet-body">
    <p style="font-size:13px;color:var(--text2);margin-bottom:13px;line-height:1.6">Paste dividend data from InvestTracker below. Expected format: one row per line with <strong>Date, Ticker, Amount</strong> (comma or tab separated). Or upload the exported CSV from your InvestTracker dividend page.</p>
    <div class="fg"><label class="flbl">Paste Dividend Data</label>
      <textarea class="finput" id="divPaste" rows="7" style="resize:vertical;user-select:text;-webkit-user-select:text" placeholder="2026-01-15, DBS, 165.00&#10;2026-02-03, KEPPEL REIT, 45.00&#10;…"></textarea>
    </div>
    <div style="text-align:center;margin:6px 0;color:var(--text3);font-size:12px">— or —</div>
    <div class="upload-zone" onclick="document.getElementById('divFile').click()" style="padding:16px">
      <div class="uz-txt">Upload InvestTracker CSV export</div>
    </div>
    <div class="fg" style="margin-top:12px"><label class="flbl">Default Income Category</label>
      <select class="fselect" id="divCatSel"></select>
    </div>
    <button class="btn" onclick="importDividends()">Import Dividends</button>
  </div>
</div>

<!-- Hidden file inputs -->

<input type="file" id="stmtFile" accept=".csv,.xlsx,.xls" style="display:none" onchange="handleFileInput(event)"/>
<input type="file" id="divFile"  accept=".csv,.txt"       style="display:none" onchange="handleDivFile(event)"/>
<input type="file" id="backupIn" accept=".json"            style="display:none" onchange="restoreBackup(event)"/>

<script>
/* ═══════════════════════════════════════════════════
   DATA STORE
═══════════════════════════════════════════════════ */
const SKEY = 'kakeibo_v4';

const DEF_EXP_CATS = [
  {id:'c1',name:'Groceries',type:'needs'},{id:'c2',name:'Rent / Mortgage',type:'needs'},
  {id:'c3',name:'Utilities',type:'needs'},{id:'c4',name:'Transport',type:'needs'},
  {id:'c5',name:'Insurance',type:'needs'},{id:'c6',name:'Dining Out',type:'wants'},
  {id:'c7',name:'Shopping',type:'wants'},{id:'c8',name:'Entertainment',type:'wants'},
  {id:'c9',name:'Travel',type:'wants'},{id:'c10',name:'Books & Edu',type:'culture'},
  {id:'c11',name:'Self-Care',type:'culture'},{id:'c12',name:'Gym / Wellness',type:'culture'},
  {id:'c13',name:'Medical',type:'unexpected'},{id:'c14',name:'Repairs',type:'unexpected'},
  {id:'c15',name:'Tax',type:'unexpected'},
];
const DEF_INC_CATS = [
  {id:'i1',name:'Salary',type:'active'},{id:'i2',name:'Freelance',type:'active'},
  {id:'i3',name:'Bonus',type:'active'},{id:'i4',name:'Rental Income',type:'passive'},
  {id:'i5',name:'Dividends',type:'passive'},{id:'i6',name:'UT Distribution',type:'passive'},
  {id:'i7',name:'Interest',type:'passive'},{id:'i8',name:'Other Income',type:'passive'},
];
const DEF_BUDGETS = {needs:2000, wants:800, culture:300, unexpected:500};

function loadDB(){
  try{const r=localStorage.getItem(SKEY);if(r)return JSON.parse(r);}catch(e){}
  return {transactions:[],income:[],expCats:DEF_EXP_CATS,incCats:DEF_INC_CATS,budgets:{...DEF_BUDGETS}};
}
function saveDB(){localStorage.setItem(SKEY,JSON.stringify(DB));}
let DB = loadDB();
if(!DB.budgets) DB.budgets={...DEF_BUDGETS};
if(!DB.budgetsByMonth) DB.budgetsByMonth={};

/* ═══════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════ */
let activeTab='journal', selMonth=null;
let expDate=new Date(), incDate=new Date();
let calState={};
let expKType='', editExpId=null, editIncId=null;
let impType='expense', parsedRows=[], stmtHdrs=[];

/* ═══════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════ */
const S2=n=>n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fmtS=n=>'S$ '+S2(Math.abs(n));
const mk=d=>d.slice(0,7);
const mlbl=k=>{const[y,m]=k.split('-');return new Date(+y,+m-1).toLocaleDateString('en-SG',{month:'short',year:'numeric'});};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const getEC=id=>DB.expCats.find(c=>c.id===id)||null;
const getIC=id=>DB.incCats.find(c=>c.id===id)||null;
const KK_ICO={needs:'🏠',wants:'✨',culture:'📚',unexpected:'⚡'};
const KK_CLR={needs:'var(--needs)',wants:'var(--wants)',culture:'var(--culture)',unexpected:'var(--unexpected)'};

function months(){
  const s=new Set();
  DB.transactions.forEach(t=>s.add(mk(t.date)));
  DB.income.forEach(t=>s.add(mk(t.date)));
  if(!s.size){const n=new Date();s.add(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`);}
  return[...s].sort().reverse();
}
function ensureMo(){
  const ms=months();
  if(!selMonth||!ms.includes(selMonth)){
    const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
    selMonth=ms.includes(cur)?cur:ms[0];
  }
}
function dstr(d){return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseDS(s){const[y,m,d]=s.split('-');return new Date(+y,+m-1,+d);}
function fmtDD(d){return d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* YTD helpers */
function ytdMonths(){
  const n=new Date(); const yr=n.getFullYear().toString();
  return months().filter(m=>m.startsWith(yr));
}
function ytdExp(){return DB.transactions.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,t)=>s+t.amount,0);}
function ytdInc(){return DB.income.filter(t=>ytdMonths().includes(mk(t.date))).reduce((s,i)=>s+i.amount,0);}

/* ═══════════════════════════════════════════════════
   TABS
═══════════════════════════════════════════════════ */
function goTab(t){
  activeTab=t;
  document.querySelectorAll('.tab-item').forEach(el=>el.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('pg-'+t).classList.add('active');
  document.getElementById('contentArea').scrollTop=0;
  const fab=document.getElementById('fab');
  if(t==='settings'){fab.style.display='none';}
  else{
    fab.style.display='';
    if(t==='income'){fab.style.background='var(--income)';fab.style.boxShadow='0 6px 20px rgba(46,125,85,.3)';}
    else{fab.style.background='var(--accent)';fab.style.boxShadow='0 6px 20px rgba(181,96,26,.35)';}
  }
  renderTab();
}
function fabTap(){
  if(activeTab==='income'){editIncId=null;openSheet('incSheet');}
  else{editExpId=null;openSheet('expSheet');}
}

/* ═══════════════════════════════════════════════════
   RENDER DISPATCH
═══════════════════════════════════════════════════ */
function renderAll(){buildMScrollers();renderTab();}
function renderTab(){
  ensureMo();
  document.getElementById('hdrPill').textContent=selMonth?mlbl(selMonth):'—';
  if(activeTab==='journal')   renderJournal();
  if(activeTab==='budget')    renderBudget();
  if(activeTab==='analytics'){buildAcSelectors();renderAnalytics();}
  if(activeTab==='income')    renderIncomePg();
}

/* ── Month scrollers ── */
function buildMScrollers(){
  const ms=months(); ensureMo();
  ['mScroll','incMScroll'].forEach(id=>{
    const el=document.getElementById(id); el.innerHTML='';
    ms.forEach(m=>{
      const c=document.createElement('div');
      c.className='mchip'+(m===selMonth?' on':'');
      c.textContent=mlbl(m);
      c.onclick=()=>{selMonth=m;renderAll();};
      el.appendChild(c);
    });
  });
}

/* ═══════════════════════════════════════════════════
   JOURNAL PAGE
═══════════════════════════════════════════════════ */
function renderJournal(){
  ensureMo();
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const incs=DB.income.filter(t=>mk(t.date)===selMonth);
  const totE=txns.reduce((s,t)=>s+t.amount,0);
  const totI=incs.reduce((s,i)=>s+i.amount,0);
  const net=totI-totE;

  document.getElementById('heroLbl').textContent=mlbl(selMonth);
  document.getElementById('incLbl').textContent=mlbl(selMonth);
  const hn=document.getElementById('heroNet');
  hn.textContent=(net<0?'−':'')+fmtS(net);
  hn.className='hero-net '+(net>=0?'pos':'neg');
  document.getElementById('heroInc').textContent=S2(totI);
  document.getElementById('heroExp').textContent=S2(totE);
  document.getElementById('heroYTD').textContent=S2(ytdInc()-ytdExp());
  document.getElementById('heroYTDExp').textContent=S2(ytdExp());

  // Kakeibo cards
  ['needs','wants','culture','unexpected'].forEach(t=>{
    const its=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;});
    const k=t.charAt(0).toUpperCase()+t.slice(1);
    document.getElementById('kk'+k).textContent=S2(its.reduce((s,i)=>s+i.amount,0));
    document.getElementById('kk'+k+'Ct').textContent=its.length+' item'+(its.length!==1?'s':'');
  });

  renderTxList('txList',txns,false);
}

/* ── Transaction list ── */
function renderTxList(cid, txns, isInc){
  const el=document.getElementById(cid);
  if(!txns.length){
    el.innerHTML=`<div class="empty"><div class="empty-ico">${isInc?'💰':'📝'}</div><div class="empty-txt">No entries this month.<br>Tap <strong>＋</strong> to add one.</div></div>`;
    return;
  }
  const grps={};
  txns.forEach(t=>{if(!grps[t.date])grps[t.date]=[];grps[t.date].push(t);});
  el.innerHTML='';
  Object.keys(grps).sort().reverse().forEach(date=>{
    const g=document.createElement('div');
    const d=new Date(date+'T00:00:00');
    g.innerHTML=`<div class="tx-date-lbl">${d.toLocaleDateString('en-SG',{weekday:'short',day:'numeric',month:'long'})}</div>`;
    grps[date].forEach(tx=>{
      let type,ico,name,sub,amtHtml;
      if(isInc){
        const cat=getIC(tx.catId);type='income';ico='💰';
        name=cat?cat.name:'Income';
        sub=tx.note||(tx.type==='active'?'Active':'Passive');
        amtHtml=`<span style="color:var(--income)">+${S2(tx.amount)}</span>`;
      }else{
        const cat=getEC(tx.catId);type=cat?cat.type:'needs';
        ico=KK_ICO[type]||'💸';name=cat?cat.name:'Unknown';
        sub=tx.note||(type.charAt(0).toUpperCase()+type.slice(1));
        amtHtml=`−${S2(tx.amount)}`;
      }
      const did=isInc?`inc-${tx.id}`:`exp-${tx.id}`;
      const efn=isInc?`editInc('${tx.id}')`:`editExp('${tx.id}')`;
      const w=document.createElement('div');w.className='tx-wrap';
      w.innerHTML=`
        <div class="tx-del-bg">🗑</div>
        <div class="tx-item ${type}" id="${did}"
             ontouchstart="swS(event,'${did}')"
             ontouchmove="swM(event,'${did}')"
             ontouchend="swE(event,'${did}',${isInc})"
             onclick="${efn}">
          <div class="tx-ico">${ico}</div>
          <div class="tx-info">
            <div class="tx-name">${esc(name)}</div>
            <div class="tx-sub">${esc(sub)}</div>
          </div>
          <div class="tx-amt">${amtHtml}</div>
        </div>`;
      g.appendChild(w);
    });
    el.appendChild(g);
  });
}

/* ═══════════════════════════════════════════════════
   BUDGET PAGE
═══════════════════════════════════════════════════ */
function renderBudget(){
  ensureMo();
  document.getElementById('bvMonthChip').textContent=mlbl(selMonth);
  document.getElementById('bvMonthChip').className='mchip on';
  renderBvsaTable();
  renderBvaChart();
}

function openBudgetMonthPicker(){
  const ms=months(); const idx=ms.indexOf(selMonth);
  const next=ms[(idx+1)%ms.length];
  selMonth=next; renderAll();
}

function renderBvsaTable(){
  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexC2={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  let totalBgt=0,totalAct=0;
  const tbody=document.getElementById('bvsaTbody');
  tbody.innerHTML='';

  types.forEach(type=>{
    const act=txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===type;}).reduce((s,t)=>s+t.amount,0);
    const bv=parseFloat(bgtMonth[type])||0;
    const dev=act-bv;
    const pct=bv>0?(dev/bv*100):null;
    totalBgt+=bv; totalAct+=act;
    const cls=dev>0?'over':dev<0?'under':'zero';
    const devSign=dev>0?'+':'';
    const tr=document.createElement('tr');
    tr.innerHTML=`
      <td><div class="bvsa-cat-name"><div class="bvsa-dot" style="background:${hexC2[type]}"></div>${labels[type]}</div></td>
      <td style="font-size:11px">${bv>0?S2(bv):'—'}</td>
      <td style="font-size:11px;color:${act>bv&&bv>0?'var(--over)':'inherit'}">${S2(act)}</td>
      <td><div class="dev-cell ${cls}">
        <span class="dev-amt">${bv>0?devSign+S2(Math.abs(dev)):'—'}</span>
        <span class="dev-pct">${pct!==null?(pct>=0?'+':'')+pct.toFixed(2)+'%':'—'}</span>
      </div></td>`;
    tbody.appendChild(tr);
  });

  const totalDev=totalAct-totalBgt;
  const totalPct=totalBgt>0?(totalDev/totalBgt*100):null;
  const cls=totalDev>0?'over':totalDev<0?'under':'zero';
  const tr=document.createElement('tr');
  tr.className='bvsa-total-row';
  tr.innerHTML=`
    <td>Total</td>
    <td>${totalBgt>0?S2(totalBgt):'—'}</td>
    <td style="color:${totalDev>0?'var(--over)':'inherit'}">${S2(totalAct)}</td>
    <td><div class="dev-cell ${cls}">
      <span class="dev-amt">${totalBgt>0?(totalDev>=0?'+':'−')+S2(Math.abs(totalDev)):'—'}</span>
      <span class="dev-pct">${totalPct!==null?(totalPct>=0?'+':'')+totalPct.toFixed(2)+'%':'—'}</span>
    </div></td>`;
  tbody.appendChild(tr);
}

/* ── Budget vs Actual bar+line chart ── */
function renderBvaChart(){
  const svg=document.getElementById('bvaSvg');
  const lgnd=document.getElementById('bvaLegend');
  if(!svg||!lgnd)return;

  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'Needs',wants:'Wants',culture:'Culture',unexpected:'Unexpected'};
  const clrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};

  const txns=DB.transactions.filter(t=>mk(t.date)===selMonth);
  const bgtKey=selMonth;
  const bgtMonth=DB.budgetsByMonth&&DB.budgetsByMonth[bgtKey]?DB.budgetsByMonth[bgtKey]:(DB.budgets||{});

  const actuals=types.map(t=>txns.filter(tx=>{const c=getEC(tx.catId);return c&&c.type===t;}).reduce((s,tx)=>s+tx.amount,0));
  const budgets=types.map(t=>parseFloat(bgtMonth[t])||0);
  const maxV=Math.max(...actuals,...budgets,1);

  // Chart dimensions
  const W=320,H=160;
  const PAD={t:10,r:12,b:32,l:44};
  const iW=W-PAD.l-PAD.r, iH=H-PAD.t-PAD.b;
  const grpW=iW/types.length;
  const barW=grpW*0.55;

  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('height',H);

  let s='';
  // Y grid + labels
  [0,0.25,0.5,0.75,1].forEach(p=>{
    const yv=(PAD.t+iH*(1-p)).toFixed(1);
    s+=`<line x1="${PAD.l}" y1="${yv}" x2="${W-PAD.r}" y2="${yv}" stroke="rgba(139,118,90,.14)" stroke-width=".7"/>`;
    const lv=maxV*p;
    const lbl=lv>=1000?(lv/1000).toFixed(1)+'k':lv.toFixed(0);
    s+=`<text x="${PAD.l-3}" y="${parseFloat(yv)+3.5}" text-anchor="end" font-size="8" fill="rgba(107,90,68,.65)" font-family="'IBM Plex Mono',monospace">${lbl}</text>`;
  });
  // X axis
  s+=`<line x1="${PAD.l}" y1="${PAD.t+iH}" x2="${W-PAD.r}" y2="${PAD.t+iH}" stroke="rgba(139,118,90,.3)" stroke-width=".8"/>`;

  types.forEach((t,i)=>{
    const bx=PAD.l+i*grpW+grpW/2;
    const act=actuals[i], bv=budgets[i];
    const actH=Math.max((act/maxV)*iH,act>0?2:0);
    const barX=bx-barW/2;
    const barY=PAD.t+iH-actH;
    // Bar (actual)
    s+=`<rect x="${barX.toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${actH.toFixed(1)}" rx="3" fill="${clrs[t]}" opacity=".85"/>`;
    // Actual value label on bar (if fits)
    if(actH>14) s+=`<text x="${bx.toFixed(1)}" y="${(barY+actH-4).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="rgba(255,255,255,.9)" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    else if(act>0) s+=`<text x="${bx.toFixed(1)}" y="${(barY-2).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="${clrs[t]}" font-family="'IBM Plex Mono',monospace">${S2(act)}</text>`;
    // Budget line marker
    if(bv>0){
      const lineY=(PAD.t+iH-Math.max((bv/maxV)*iH,0)).toFixed(1);
      const x1=(bx-grpW*.42).toFixed(1), x2=(bx+grpW*.42).toFixed(1);
      s+=`<line x1="${x1}" y1="${lineY}" x2="${x2}" y2="${lineY}" stroke="${clrs[t]}" stroke-width="2" stroke-dasharray="4,2"/>`;
      s+=`<circle cx="${bx.toFixed(1)}" cy="${lineY}" r="2.5" fill="${clrs[t]}" opacity=".7"/>`;
    }
    // Category label
    s+=`<text x="${bx.toFixed(1)}" y="${(PAD.t+iH+11).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="rgba(107,90,68,.8)" font-family="'IBM Plex Sans',sans-serif" font-weight="500">${labels[t].slice(0,5)}</text>`;
  });

  svg.innerHTML=s;

  // Legend
  lgnd.innerHTML=`
    <div class="lc-legend-item"><div class="lc-leg-bar" style="background:var(--accent);opacity:.85"></div>Actual</div>
    <div class="lc-legend-item"><div class="lc-leg-line" style="color:var(--text3)"></div>Budget</div>
    ${types.map(t=>`<div class="lc-legend-item"><div class="lc-leg-bar" style="background:${clrs[t]};opacity:.8"></div>${labels[t]}</div>`).join('')}
  `;
}

/* Budget edit sheet — per-month */
function openBudgetEditSheet(){
  // Populate month selector
  const msel=document.getElementById('budgetMonthSel');
  const ms=months(); ensureMo();
  // Also add future months (next 3)
  const allMs=[...ms];
  const last=allMs[0]; // most recent
  const [ly,lm]=last.split('-').map(Number);
  for(let i=1;i<=3;i++){
    const nm=lm+i>12?lm+i-12:lm+i;
    const ny=lm+i>12?ly+1:ly;
    const mk2=`${ny}-${String(nm).padStart(2,'0')}`;
    if(!allMs.includes(mk2)) allMs.unshift(mk2);
  }
  msel.innerHTML=allMs.map(m=>`<option value="${m}"${m===selMonth?' selected':''}>${mlbl(m)}</option>`).join('');
  msel.onchange=()=>renderBudgetEditBody(msel.value);
  renderBudgetEditBody(msel.value||selMonth);
}

function renderBudgetEditBody(monthKey){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const existing=DB.budgetsByMonth[monthKey]||DB.budgets||{};
  const body=document.getElementById('budgetEditBody');
  const types=['needs','wants','culture','unexpected'];
  const labels={needs:'🏠 Needs',wants:'✨ Wants',culture:'📚 Culture',unexpected:'⚡ Unexpected'};
  const hexClrs={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
  body.innerHTML=types.map(t=>`
    <div class="budget-edit-row">
      <div class="budget-dot" style="background:${hexClrs[t]}"></div>
      <div class="budget-edit-label">${labels[t]}</div>
      <input class="budget-input" id="bi_${t}" type="number" inputmode="decimal" value="${existing[t]||''}" placeholder="0.00"/>
    </div>`).join('');
}

function saveBudgets(){
  if(!DB.budgetsByMonth) DB.budgetsByMonth={};
  const msel=document.getElementById('budgetMonthSel');
  const mKey=msel?msel.value:selMonth;
  const obj={};
  ['needs','wants','culture','unexpected'].forEach(t=>{
    obj[t]=parseFloat(document.getElementById('bi_'+t).value)||0;
  });
  DB.budgetsByMonth[mKey]=obj;
  // Also update global fallback
  DB.budgets=obj;
  saveDB();closeSheet('budgetEditSheet');renderBudget();showToast('✓ Budget saved for '+mlbl(mKey),'ok');
}

/* ═══════════════════════════════════════════════════
   ANALYTICS PAGE
═══════════════════════════════════════════════════ */
let acMode='monthly'; // 'monthly' or 'accum'

function setAcMode(mode){
  acMode=mode;
  document.getElementById('acMonthly').classList.toggle('active',mode==='monthly');
  document.getElementById('acAccum').classList.toggle('active',mode==='accum');
  const toSel=document.getElementById('acToSel');
  toSel.style.display=mode==='accum'?'':'none';
  renderAnalytics();
}

function buildAcSelectors(){
  const ms=months();
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const curFrom=fromSel.value||selMonth||ms[0];
  const curTo=toSel.value||ms[0];
  fromSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curFrom?' selected':''}>${mlbl(m)}</option>`).join('');
  toSel.innerHTML=ms.map(m=>`<option value="${m}"${m===curTo?' selected':''}>${mlbl(m)}</option>`).join('');
  fromSel.onchange=renderAnalytics;
  toSel.onchange=renderAnalytics;
}

function getAcTxns(){
  const fromSel=document.getElementById('acFromSel');
  const toSel=document.getElementById('acToSel');
  const fromM=fromSel?fromSel.value:selMonth;
  if(acMode==='monthly'){
    return {
      txns:DB.transactions.filter(t=>mk(t.date)===fromM),
      incs:DB.income.filter(t=>mk(t.date)===fromM),
      label:mlbl(fromM)
    };
  } else {
    const toM=toSel?toSel.value:fromM;
    const [f0,t0]=[fromM,toM].sort();
    const inRange=m=>m>=f0&&m<=t0;
    return {
      txns:DB.transactions.filter(t=>inRange(mk(t.date))),
      incs:DB.income.filter(t=>inRange(mk(t.date))),
      label:`${mlbl(f0)} → ${mlbl(t0)}`
    };
  }
}

function renderAnalytics(){
  buildAcSelectors();
  const {txns,incs,label}=getAcTxns();
  const totalExp=txns.reduce((s,t)=>s+t.amount,0);
  const totalInc=incs.reduce((s,i)=>s+i.amount,0);
  const net=totalInc-totalExp;
  document.getElementById('acInc').textContent=S2(totalInc);
  document.getElementById('acExp').textContent=S2(totalExp);
  const netEl=document.getElementById('acNet');
  netEl.textContent=(net<0?'−':'')+S2(Math.abs(net));
  netEl.className='ac-stat-val '+(net>=0?'pos':'neg');

  renderPieChart('expPieSvg','expPieLgnd','expPieCtr', buildExpPieData(txns), 'S$ '+S2(totalExp), 'Expenses');
  renderPieChart('incPieSvg','incPieLgnd','incPieCtr', buildIncPieData(incs), 'S$ '+S2(totalInc), 'Income');
}

function buildExpPieData(txns){
  const kk={needs:{v:0,lbl:'🏠 Needs',clr:'#4a7c6f'},wants:{v:0,lbl:'✨ Wants',clr:'#b5601a'},culture:{v:0,lbl:'📚 Culture',clr:'#7055a0'},unexpected:{v:0,lbl:'⚡ Unexpected',clr:'#a07820'}};
  txns.forEach(t=>{const c=getEC(t.catId);if(c&&kk[c.type])kk[c.type].v+=t.amount;});
  return Object.entries(kk).filter(([,d])=>d.v>0).map(([k,d])=>({name:d.lbl,value:d.v,color:d.clr}));
}

function buildIncPieData(incs){
  // Group by income category
  const cats={};
  const CAT_CLRS=['#2e7d55','#1e6a8a','#5e8a2e','#6e4a8a','#8a6e2e','#2e5a7d'];
  incs.forEach(i=>{
    const c=getIC(i.catId);const n=c?c.name:'Other';
    if(!cats[n])cats[n]=0; cats[n]+=i.amount;
  });
  return Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([n,v],i)=>({name:n,value:v,color:CAT_CLRS[i%CAT_CLRS.length]}));
}

function renderPieChart(svgId, lgndId, ctrId, data, centerAmt, centerLbl){
  const svg=document.getElementById(svgId);
  const lgnd=document.getElementById(lgndId);
  const ctr=document.getElementById(ctrId);
  if(!svg||!lgnd||!ctr)return;
  svg.innerHTML='';lgnd.innerHTML='';

  ctr.innerHTML=`<div class="pie-ctr-amt">${centerAmt}</div><div class="pie-ctr-lbl">${centerLbl}</div>`;

  const total=data.reduce((s,d)=>s+d.value,0);
  if(!total||!data.length){
    // Empty circle
    svg.innerHTML='<circle cx="60" cy="60" r="48" fill="none" stroke="rgba(139,118,90,.18)" stroke-width="12"/>';
    lgnd.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';
    return;
  }

  // SVG pie (viewBox 0 0 120 120, cx=cy=60, r=48, stroke-width=16)
  const cx=60,cy=60,r=48,sw=16;
  const circ=2*Math.PI*r;
  let offset=0;
  data.forEach(d=>{
    const pct=d.value/total;
    const dash=pct*circ;
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);
    c.setAttribute('fill','none');c.setAttribute('stroke',d.color);
    c.setAttribute('stroke-width',sw);
    c.setAttribute('stroke-dasharray',`${dash.toFixed(3)} ${(circ-dash).toFixed(3)}`);
    c.setAttribute('stroke-dashoffset',(circ*.25-offset*circ).toFixed(3));
    svg.appendChild(c);
    offset+=pct;
  });
  // White hole
  const hole=document.createElementNS('http://www.w3.org/2000/svg','circle');
  hole.setAttribute('cx',cx);hole.setAttribute('cy',cy);hole.setAttribute('r',r-sw/2-4);hole.setAttribute('fill','var(--bg-card)');
  svg.appendChild(hole);

  // Legend
  lgnd.innerHTML=data.map(d=>{
    const pct=(d.value/total*100).toFixed(1);
    return`<div class="pie-lg-row">
      <div class="pie-lg-dot" style="background:${d.color}"></div>
      <div class="pie-lg-name">${esc(d.name)}</div>
      <div class="pie-lg-pct">${pct}%</div>
      <div class="pie-lg-amt">${S2(d.value)}</div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════════════════
   INCOME PAGE
═══════════════════════════════════════════════════ */
function renderIncomePg(){
  ensureMo();
  const items=DB.income.filter(t=>mk(t.date)===selMonth).sort((a,b)=>b.date.localeCompare(a.date));
  const tot=items.reduce((s,i)=>s+i.amount,0);
  const act=items.filter(i=>i.type==='active').reduce((s,i)=>s+i.amount,0);
  const pas=items.filter(i=>i.type==='passive').reduce((s,i)=>s+i.amount,0);
  document.getElementById('heroIncTotal').textContent=fmtS(tot);
  document.getElementById('heroActive').textContent=S2(act);
  document.getElementById('heroPassive').textContent=S2(pas);
  document.getElementById('heroIncYTD').textContent=S2(ytdInc());
  const cats={};
  items.forEach(i=>{const c=getIC(i.catId);const n=c?c.name:'Other';cats[n]=(cats[n]||0)+i.amount;});
  const el=document.getElementById('incBars');
  const sorted=Object.entries(cats).sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:1;
  if(!sorted.length){el.innerHTML='<div style="color:var(--text3);font-size:12px;padding:4px">No data</div>';}
  else el.innerHTML=sorted.map(([n,v])=>`<div class="bar-row"><div class="bar-lbl">${esc(n)}</div><div class="bar-track"><div class="bar-fill" style="width:${(v/max*100).toFixed(1)}%;background:var(--income)"></div></div><div class="bar-val">${S2(v)}</div></div>`).join('');
  renderTxList('incTxList',items,true);
}

/* ═══════════════════════════════════════════════════
   CALENDAR
═══════════════════════════════════════════════════ */
function initCal(id,date,cb){calState[id]={year:date.getFullYear(),month:date.getMonth(),sel:date,cb};renderCal(id);}
function renderCal(id){
  const s=calState[id];if(!s)return;
  const el=document.getElementById(id);
  const {year,month,sel}=s;
  const fd=new Date(year,month,1).getDay();
  const dim=new Date(year,month+1,0).getDate();
  const today=new Date();
  const ml=new Date(year,month).toLocaleDateString('en-SG',{month:'long',year:'numeric'});
  let h=`<div class="cal-hdr"><button class="cal-nav" onclick="calNv('${id}',-1)">‹</button><div class="cal-my">${ml}</div><button class="cal-nav" onclick="calNv('${id}',1)">›</button></div><div class="cal-grid">`;
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d=>{h+=`<div class="cal-dn">${d}</div>`;});
  for(let i=0;i<fd;i++) h+='<div class="cal-d empty"></div>';
  for(let d=1;d<=dim;d++){
    const iT=today.getFullYear()===year&&today.getMonth()===month&&today.getDate()===d;
    const iS=sel&&sel.getFullYear()===year&&sel.getMonth()===month&&sel.getDate()===d;
    h+=`<div class="cal-d${iT?' today':''}${iS?' sel':''}" onclick="calPk('${id}',${year},${month},${d})">${d}</div>`;
  }
  h+='</div>';el.innerHTML=h;
}
function calNv(id,d){const s=calState[id];s.month+=d;if(s.month<0){s.month=11;s.year--;}if(s.month>11){s.month=0;s.year++;}renderCal(id);}
function calPk(id,y,m,d){const s=calState[id];s.sel=new Date(y,m,d);s.cb(s.sel);renderCal(id);document.getElementById(id).classList.remove('on');}
function toggleCal(id){const el=document.getElementById(id);const was=el.classList.contains('on');document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));if(!was)el.classList.add('on');}

/* ═══════════════════════════════════════════════════
   SHEETS
═══════════════════════════════════════════════════ */
function openSheet(id){
  document.getElementById('overlay').classList.add('on');
  document.getElementById(id).classList.add('on');
  if(id==='expSheet')        prepExp();
  if(id==='incSheet')        prepInc();
  if(id==='catSheet')        renderCatSheet();
  if(id==='incCatSheet')     renderIncCatSheet();
  if(id==='budgetEditSheet') openBudgetEditSheet();
  if(id==='divSheet')        prepDivSheet();
}
function closeSheet(id){
  document.getElementById(id).classList.remove('on');
  const any=document.querySelectorAll('.sheet.on').length>0;
  if(!any) document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}
function closeAll(){
  document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('on'));
  document.getElementById('overlay').classList.remove('on');
  document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
}

/* ── Expense form ── */
function prepExp(){
  const isEdit=editExpId!==null;
  document.getElementById('expSheetTtl').textContent=isEdit?'Edit Expense':'Add Expense';
  document.getElementById('expSaveBtn').textContent=isEdit?'Update Expense':'Save Expense';
  document.getElementById('expBanner').style.display=isEdit?'':'none';
  document.getElementById('expDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('expCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.expCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${KK_ICO[c.type]} ${c.name}</option>`;});
  sel.onchange=()=>{const c=getEC(sel.value);if(c)autoType(c.type);};
  if(isEdit){
    const tx=DB.transactions.find(t=>t.id===editExpId);if(!tx)return;
    expDate=parseDS(tx.date);
    document.getElementById('expDateTxt').textContent=fmtDD(expDate);
    document.getElementById('expAmt').value=tx.amount;
    sel.value=tx.catId;autoType(tx.type);
    document.getElementById('expNote').value=tx.note||'';
  }else{
    expDate=new Date();
    document.getElementById('expDateTxt').textContent='Today — '+fmtDD(expDate);
    document.getElementById('expAmt').value='';
    document.getElementById('expNote').value='';
    sel.value='';
    document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));expKType='';
  }
  initCal('expCal',expDate,d=>{expDate=d;document.getElementById('expDateTxt').textContent=fmtDD(d);});
}
function autoType(t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.toggle('on',p.dataset.t===t));expKType=t;}
function pickType(el,t){document.querySelectorAll('#expPills .tpill').forEach(p=>p.classList.remove('on'));el.classList.add('on');expKType=t;}

/* ── Income form ── */
function prepInc(){
  const isEdit=editIncId!==null;
  document.getElementById('incSheetTtl').textContent=isEdit?'Edit Income':'Add Income';
  document.getElementById('incSaveBtn').textContent=isEdit?'Update Income':'Save Income';
  document.getElementById('incBanner').style.display=isEdit?'':'none';
  document.getElementById('incDelBtn').style.display=isEdit?'':'none';
  const sel=document.getElementById('incCat');
  sel.innerHTML='<option value="">Select…</option>';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  if(isEdit){
    const item=DB.income.find(i=>i.id===editIncId);if(!item)return;
    incDate=parseDS(item.date);
    document.getElementById('incDateTxt').textContent=fmtDD(incDate);
    document.getElementById('incAmt').value=item.amount;
    sel.value=item.catId;
    document.getElementById('incType').value=item.type||'active';
    document.getElementById('incNote').value=item.note||'';
  }else{
    incDate=new Date();
    document.getElementById('incDateTxt').textContent='Today — '+fmtDD(incDate);
    document.getElementById('incAmt').value='';
    document.getElementById('incNote').value='';
    sel.value='';document.getElementById('incType').value='active';
  }
  initCal('incCal',incDate,d=>{incDate=d;document.getElementById('incDateTxt').textContent=fmtDD(d);});
}

/* ─ Edit tap ─ */
function editExp(id){
  const el=document.getElementById('exp-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editExpId=id;openSheet('expSheet');
}
function editInc(id){
  const el=document.getElementById('inc-'+id);
  if(el&&parseFloat((el.style.transform.match(/-?[\d.]+/)||['0'])[0])<-5){el.style.transform='';return;}
  editIncId=id;openSheet('incSheet');
}

/* ─ Save ─ */
function saveExp(){
  const amt=parseFloat(document.getElementById('expAmt').value);
  const catId=document.getElementById('expCat').value;
  const note=document.getElementById('expNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  const cat=getEC(catId);const type=cat?cat.type:(expKType||'needs');
  if(editExpId){
    const i=DB.transactions.findIndex(t=>t.id===editExpId);
    if(i>-1) DB.transactions[i]={...DB.transactions[i],date:dstr(expDate),amount:amt,catId,type,note};
    showToast('✓ Expense updated','ok');
  }else{
    DB.transactions.push({id:uid(),date:dstr(expDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(expDate));
    showToast('✓ Expense saved','ok');
  }
  saveDB();closeSheet('expSheet');renderAll();
}
function saveInc(){
  const amt=parseFloat(document.getElementById('incAmt').value);
  const catId=document.getElementById('incCat').value;
  const type=document.getElementById('incType').value;
  const note=document.getElementById('incNote').value.trim();
  if(!amt||amt<=0){showToast('Enter a valid amount','err');return;}
  if(!catId){showToast('Select a category','err');return;}
  if(editIncId){
    const i=DB.income.findIndex(x=>x.id===editIncId);
    if(i>-1) DB.income[i]={...DB.income[i],date:dstr(incDate),amount:amt,catId,type,note};
    showToast('✓ Income updated','ok');
  }else{
    DB.income.push({id:uid(),date:dstr(incDate),amount:amt,catId,type,note});
    selMonth=mk(dstr(incDate));
    showToast('✓ Income saved','ok');
  }
  saveDB();closeSheet('incSheet');renderAll();
}
function delExp(){showConfirm('Delete expense?','This cannot be undone.',()=>{DB.transactions=DB.transactions.filter(t=>t.id!==editExpId);saveDB();closeSheet('expSheet');renderAll();showToast('Deleted','ok');});}
function delInc(){showConfirm('Delete income entry?','This cannot be undone.',()=>{DB.income=DB.income.filter(i=>i.id!==editIncId);saveDB();closeSheet('incSheet');renderAll();showToast('Deleted','ok');});}

/* ═══════════════════════════════════════════════════
   SWIPE-TO-DELETE
═══════════════════════════════════════════════════ */
let sx=0,sy=0,cx=0,sact=null,sHz=null;
function swS(e,id){sx=e.touches[0].clientX;sy=e.touches[0].clientY;cx=sx;sact=id;sHz=null;}
function swM(e,id){
  if(sact!==id)return;
  const dx=sx-e.touches[0].clientX,dy=sy-e.touches[0].clientY;
  if(sHz===null)sHz=Math.abs(dx)>Math.abs(dy);
  if(!sHz)return;
  e.preventDefault();cx=e.touches[0].clientX;
  const sh=sx-cx;
  if(sh>0){const el=document.getElementById(id);if(el)el.style.transform=`translateX(${-Math.min(sh,88)}px)`;}
}
function swE(e,id,isInc){
  const dx=sx-cx;const el=document.getElementById(id);
  if(dx>70){
    if(el)el.style.transform='translateX(-88px)';
    const realId=id.replace(/^(exp-|inc-)/,'');
    showConfirm('Delete entry?','This cannot be undone.',()=>{
      if(isInc)DB.income=DB.income.filter(i=>i.id!==realId);
      else DB.transactions=DB.transactions.filter(t=>t.id!==realId);
      saveDB();renderAll();showToast('Deleted','ok');
    },()=>{if(el)el.style.transform='';});
  }else{if(el)el.style.transform='';}
  sact=null;sHz=null;
}

/* ═══════════════════════════════════════════════════
   CONFIRM
═══════════════════════════════════════════════════ */
let _cfOk=null,_cfCx=null;
function showConfirm(title,text,ok,cx){
  _cfOk=ok;_cfCx=cx||null;
  document.getElementById('cfTitle').textContent=title;
  document.getElementById('cfText').textContent=text;
  document.getElementById('confirmDlg').classList.add('on');
}
function closeConfirm(){
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfCx)_cfCx();_cfOk=null;_cfCx=null;
}
document.getElementById('cfOkBtn').onclick=()=>{
  document.getElementById('confirmDlg').classList.remove('on');
  if(_cfOk){_cfOk();_cfOk=null;}
};

/* ═══════════════════════════════════════════════════
   CATEGORY MANAGEMENT
═══════════════════════════════════════════════════ */
const hexC={needs:'#4a7c6f',wants:'#b5601a',culture:'#7055a0',unexpected:'#a07820'};
function renderCatSheet(){
  const body=document.getElementById('catBody');
  let h='';
  DB.expCats.forEach(c=>{
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${hexC[c.type]||'#888'}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chExpCT('${c.id}',this.value)">${['needs','wants','culture','unexpected'].map(t=>`<option value="${t}"${t===c.type?' selected':''}>${t}</option>`).join('')}</select><button class="cm-del" onclick="rmExpC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="ncn" placeholder="New category…" type="text"/><select class="fselect" id="nct" style="width:110px;font-size:12px;padding:8px 28px 8px 8px"><option value="needs">🏠 Needs</option><option value="wants">✨ Wants</option><option value="culture">📚 Culture</option><option value="unexpected">⚡ Unexpected</option></select><button class="add-btn" onclick="addExpC()">Add</button></div>`;
  body.innerHTML=h;
}
function chExpCT(id,t){const c=DB.expCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderCatSheet();}}
function rmExpC(id){DB.expCats=DB.expCats.filter(c=>c.id!==id);saveDB();renderCatSheet();renderAll();}
function addExpC(){const n=document.getElementById('ncn').value.trim(),t=document.getElementById('nct').value;if(!n){showToast('Enter name','err');return;}DB.expCats.push({id:uid(),name:n,type:t});saveDB();renderCatSheet();showToast('✓ Added','ok');}

function renderIncCatSheet(){
  const body=document.getElementById('incCatBody');
  let h='';
  DB.incCats.forEach(c=>{
    const clr=c.type==='active'?'var(--income)':'var(--passive)';
    h+=`<div class="cm-row"><div class="cm-dot" style="background:${clr}"></div><div style="flex:1"><div class="cm-name">${esc(c.name)}</div><div class="cm-type" style="color:${clr}">${c.type}</div></div><select class="fselect" style="width:auto;font-size:12px;padding:6px 28px 6px 8px" onchange="chIncCT('${c.id}',this.value)"><option value="active"${c.type==='active'?' selected':''}>Active</option><option value="passive"${c.type==='passive'?' selected':''}>Passive</option></select><button class="cm-del" onclick="rmIncC('${c.id}')">✕</button></div>`;
  });
  h+=`<div class="add-row"><input class="add-inp" id="nin" placeholder="New income category…" type="text"/><select class="fselect" id="nit" style="width:100px;font-size:12px;padding:8px 28px 8px 8px"><option value="active">Active</option><option value="passive">Passive</option></select><button class="add-btn inc" onclick="addIncC()">Add</button></div>`;
  body.innerHTML=h;
}
function chIncCT(id,t){const c=DB.incCats.find(c=>c.id===id);if(c){c.type=t;saveDB();renderIncCatSheet();}}
function rmIncC(id){DB.incCats=DB.incCats.filter(c=>c.id!==id);saveDB();renderIncCatSheet();}
function addIncC(){const n=document.getElementById('nin').value.trim(),t=document.getElementById('nit').value;if(!n){showToast('Enter name','err');return;}DB.incCats.push({id:uid(),name:n,type:t});saveDB();renderIncCatSheet();showToast('✓ Added','ok');}

/* ═══════════════════════════════════════════════════
   DIVIDEND PULL (InvestTracker integration)
═══════════════════════════════════════════════════ */
function pullDividends(){
  const sel=document.getElementById('divCatSel');
  if(sel){
    sel.innerHTML='';
    DB.incCats.filter(c=>c.type==='passive').forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
    // pre-select "Dividends" if it exists
    const divCat=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
    if(divCat)sel.value=divCat.id;
  }
  openSheet('divSheet');
}
function prepDivSheet(){
  const sel=document.getElementById('divCatSel');
  sel.innerHTML='';
  DB.incCats.forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
  const dc=DB.incCats.find(c=>c.name.toLowerCase().includes('dividend'));
  if(dc)sel.value=dc.id;
}
function handleDivFile(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{ document.getElementById('divPaste').value=ev.target.result; };
  r.readAsText(f); e.target.value='';
}
function importDividends(){
  const raw=document.getElementById('divPaste').value.trim();
  const catId=document.getElementById('divCatSel').value;
  if(!raw){showToast('Paste or upload dividend data','err');return;}
  let added=0,skipped=0;
  const lines=raw.split(/\r?\n/).filter(l=>l.trim());
  lines.forEach(line=>{
    // Skip header-like lines
    if(/date|ticker|amount|description/i.test(line)&&!line.match(/\d/)) return;
    // Split by comma or tab
    const parts=line.split(/[,\t]/).map(s=>s.trim().replace(/^"|"$/g,''));
    if(parts.length<2){skipped++;return;}
    // Find date, ticker/desc, amount
    let dt=null,desc='',amt=0;
    parts.forEach(p=>{
      if(!dt){const pd=parseDate(p);if(pd)dt=pd;}
      if(!amt&&p.match(/^\d+(\.\d+)?$/))amt=parseFloat(p);
      if(!desc&&isNaN(parseFloat(p))&&!parseDate(p))desc=p;
    });
    if(!dt||!amt){skipped++;return;}
    // Avoid duplicates
    const exists=DB.income.some(i=>i.date===dt&&Math.abs(i.amount-amt)<0.001&&i.catId===catId);
    if(exists){skipped++;return;}
    DB.income.push({id:uid(),date:dt,amount:amt,catId,type:'passive',note:desc||'Dividend'});
    added++;
  });
  saveDB();closeSheet('divSheet');renderAll();
  showToast(`✓ Imported ${added} dividends${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
}

/* ═══════════════════════════════════════════════════
   CSV / XLSX IMPORT  (FIXED: robust number parsing)
═══════════════════════════════════════════════════ */
function setImpType(t){
  impType=t;
  document.getElementById('itExp').className='itbtn'+(t==='expense'?' on-exp':'');
  document.getElementById('itInc').className='itbtn'+(t==='income'?' on-inc':'');
  updImpCatDd();
}
function handleDrop(e){e.preventDefault();document.getElementById('upZone').classList.remove('hover');const f=e.dataTransfer.files[0];if(f)processFile(f);}
function handleFileInput(e){const f=e.target.files[0];if(f)processFile(f);e.target.value='';}

function processFile(f){
  const nm=f.name.toLowerCase();
  if(nm.endsWith('.csv')){
    const r=new FileReader();r.onload=ev=>parseCSV(ev.target.result);r.readAsText(f);
  } else if(nm.endsWith('.xlsx')||nm.endsWith('.xls')){
    const r=new FileReader();r.onload=ev=>parseXLSX_async(ev.target.result);r.readAsArrayBuffer(f);
  } else showToast('Upload CSV or Excel file','err');
}

/* ── Rock-solid CSV parser ── */
function parseCSV(text){
  // Normalise line endings, strip BOM
  text=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
  const lines=text.split('\n');
  // Find first non-empty line as header
  let hi=0; while(hi<lines.length&&!lines[hi].trim()) hi++;
  if(hi>=lines.length){showToast('Empty file','err');return;}
  stmtHdrs=csvLine(lines[hi]);
  parsedRows=[];
  for(let i=hi+1;i<lines.length;i++){
    if(!lines[i].trim()) continue;
    const vals=csvLine(lines[i]);
    if(vals.every(v=>!v.trim())) continue;
    const row={};
    stmtHdrs.forEach((h,idx)=>row[h]=(vals[idx]||'').trim());
    parsedRows.push(row);
  }
  if(!parsedRows.length){showToast('No data rows found','err');return;}
  showMapper();
}

/* RFC-4180 compliant CSV line splitter */
function csvLine(line){
  const res=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){
      if(inQ&&line[i+1]==='"'){cur+='"';i++;}
      else inQ=!inQ;
    } else if(ch===','&&!inQ){res.push(cur);cur='';}
    else cur+=ch;
  }
  res.push(cur);
  return res.map(s=>s.replace(/^"|"$/g,''));
}

/* ── XLSX via DecompressionStream (async) ── */
async function parseXLSX_async(buf){
  showToast('Reading Excel…','inf');
  try{
    const zip=await unzipAsync(buf);
    const ss=parseSSXML(zip['xl/sharedStrings.xml']||'');
    const skey=Object.keys(zip).find(k=>k.match(/xl\/worksheets\/sheet\d/));
    const sheet=zip[skey]||'';
    const rows=parseSheetXML(sheet,ss);
    if(!rows.length){showToast('No data in sheet','err');return;}
    stmtHdrs=rows[0].map(String);
    parsedRows=rows.slice(1).map(vals=>{const r={};stmtHdrs.forEach((h,i)=>r[h]=String(vals[i]||''));return r;}).filter(r=>Object.values(r).some(v=>v.trim()));
    if(!parsedRows.length){showToast('No data rows found','err');return;}
    showMapper();
  }catch(e){showToast('Excel parse failed — try CSV export','err');console.error(e);}
}

async function unzipAsync(buf){
  const view=new DataView(buf),bytes=new Uint8Array(buf);
  const files={};let off=0;
  while(off<bytes.length-4){
    if(view.getUint32(off,true)!==0x04034b50){off++;continue;}
    const comp=view.getUint16(off+8,true);
    const csz=view.getUint32(off+18,true);
    const fnl=view.getUint16(off+26,true);
    const exl=view.getUint16(off+28,true);
    const fn=new TextDecoder().decode(bytes.slice(off+30,off+30+fnl));
    const ds=off+30+fnl+exl;
    const cd=bytes.slice(ds,ds+csz);
    if(comp===0){files[fn]=new TextDecoder().decode(cd);}
    else if(comp===8){
      try{
        if(typeof DecompressionStream!=='undefined'){
          const ds2=new DecompressionStream('deflate-raw');
          const w=ds2.writable.getWriter(),r2=ds2.readable.getReader();
          w.write(cd);w.close();
          const chunks=[];let done=false;
          while(!done){const{value,done:d}=await r2.read();if(d){done=true;}else chunks.push(value);}
          const total=chunks.reduce((s,c)=>s+c.length,0);
          const out=new Uint8Array(total);let pos=0;
          chunks.forEach(c=>{out.set(c,pos);pos+=c.length;});
          files[fn]=new TextDecoder().decode(out);
        }
      }catch(e){files[fn]='';}
    }
    off=ds+csz;
  }
  return files;
}

function parseSSXML(xml){
  if(!xml)return[];
  const res=[];
  const re=/<si>([\s\S]*?)<\/si>/g;let m;
  while((m=re.exec(xml))!==null){
    // Extract all <t> text within this <si>
    const txt=[...(m[1].match(/<t[^>]*>([^<]*)<\/t>/g)||[])].map(s=>s.replace(/<[^>]+>/g,''));
    res.push(txt.join('').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)));
  }
  return res;
}

function parseSheetXML(xml,ss){
  if(!xml)return[];
  const rows=[];
  const rRe=/<row\b[^>]*>([\s\S]*?)<\/row>/g;let rm;
  while((rm=rRe.exec(xml))!==null){
    const rowXml=rm[1];const cells=[];
    const cRe=/<c\b([^>]*)>([\s\S]*?)<\/c>/g;let cm;
    while((cm=cRe.exec(rowXml))!==null){
      const attrs=cm[1],inner=cm[2];
      const t=(attrs.match(/\bt="([^"]+)/)||[])[1]||'';
      const v=(inner.match(/<v>([^<]*)<\/v>/)||[])[1]||'';
      const fi=(inner.match(/<is>[\s\S]*?<t>([^<]*)<\/t>/)||[])[1]||'';
      let val='';
      if(fi)val=fi;
      else if(t==='s')val=ss[parseInt(v)]||'';
      else if(t==='str')val=v;
      else val=v;  // numeric or date serial — keep as string, parseAmount handles it
      cells.push(val);
    }
    if(cells.length)rows.push(cells);
  }
  return rows;
}

/* ── Column mapper ── */
function showMapper(){
  document.getElementById('colMapSec').style.display='';
  const opts=stmtHdrs.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join('');
  ['mDate','mDesc','mAmt'].forEach(id=>{document.getElementById(id).innerHTML=opts;});
  document.getElementById('mCat').innerHTML='<option value="">(auto)</option>'+opts;
  // Auto-detect
  const lo=stmtHdrs.map(h=>h.toLowerCase());
  const pick=kws=>{const i=lo.findIndex(h=>kws.some(k=>h.includes(k)));return i>=0?String(i):'0';};
  document.getElementById('mDate').value=pick(['date','txn','posting','trans']);
  document.getElementById('mDesc').value=pick(['desc','narr','particular','ref','merchant','detail','remark']);
  document.getElementById('mAmt').value=pick(['amount','amt','debit','withdraw','credit','value']);
  document.getElementById('mCat').value=pick(['categ','type'])||'';
  updImpCatDd();
  renderPreview();
  ['mDate','mDesc','mAmt','mCat'].forEach(id=>{document.getElementById(id).onchange=renderPreview;});
}
function updImpCatDd(){
  const sel=document.getElementById('impDefCat');sel.innerHTML='';
  (impType==='income'?DB.incCats:DB.expCats).forEach(c=>{sel.innerHTML+=`<option value="${c.id}">${c.name}</option>`;});
}
function colVal(row,selId){
  const idx=parseInt(document.getElementById(selId).value);
  if(isNaN(idx))return'';
  return String(Object.values(row)[idx]||'').trim();
}

/* ── FIXED: parseAmount — handles all bank statement formats ── */
function parseAmount(s){
  if(s===null||s===undefined)return 0;
  let str=String(s).trim();
  if(!str||str==='—'||str==='-'||str.toLowerCase()==='nil')return 0;
  // Handle parentheses for negative: (123.45) → -123.45
  const neg=str.startsWith('(')||str.startsWith('-');
  // Strip everything except digits, dot, comma
  str=str.replace(/[^0-9.,]/g,'');
  if(!str)return 0;
  // Handle comma as thousands separator (1,234.56) vs decimal (1.234,56)
  const lastComma=str.lastIndexOf(','),lastDot=str.lastIndexOf('.');
  if(lastComma>lastDot){
    // European format: 1.234,56 — comma is decimal
    str=str.replace(/\./g,'').replace(',','.');
  } else {
    // Standard: 1,234.56 — comma is thousands
    str=str.replace(/,/g,'');
  }
  const n=parseFloat(str);
  return isNaN(n)?0:(neg?-Math.abs(n):n);
}

/* ── FIXED: parseDate — handles all common SG bank formats ── */
function parseDate(s){
  if(!s)return null;
  let str=String(s).trim().replace(/^"|"$/g,'');
  if(!str)return null;
  // Already ISO
  let m;
  if((m=str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD/MM/YYYY or DD-MM-YYYY
  if((m=str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/))){{
    const[,a,b,y]=m;const yr=y.length===2?'20'+y:y;
    // SG/UK: DD/MM
    return`${yr}-${b.padStart(2,'0')}-${a.padStart(2,'0')}`;
  }}
  // YYYY/MM/DD
  if((m=str.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/)))
    return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
  // DD MMM YYYY or DD MMM YY
  const mo={'jan':'01','feb':'02','mar':'03','apr':'04','may':'05','jun':'06','jul':'07','aug':'08','sep':'09','oct':'10','nov':'11','dec':'12'};
  if((m=str.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{2,4})$/))){{
    const mo3=m[2].toLowerCase().slice(0,3);
    const yr=m[3].length===2?'20'+m[3]:m[3];
    return`${yr}-${mo[mo3]||'01'}-${m[1].padStart(2,'0')}`;
  }}
  // MMM DD YYYY
  if((m=str.match(/^([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4})$/))){{
    const yr=m[3];
    return`${yr}-${mo[m[1].toLowerCase()]||'01'}-${m[2].padStart(2,'0')}`;
  }}
  // Excel date serial (numeric)
  const serial=parseFloat(str);
  if(!isNaN(serial)&&serial>1000&&serial<100000){
    // Excel epoch is 1900-01-01 (serial 1), but has leap-year bug so offset by 25569 for Unix epoch
    const d=new Date((serial-25569)*86400*1000);
    if(!isNaN(d.getTime()))return dstr(d);
  }
  // Native parse fallback
  const nd=new Date(str);
  if(!isNaN(nd.getTime()))return dstr(nd);
  return null;
}

function renderPreview(){
  const pvBox=document.getElementById('prevBox'); pvBox.className='prev-box on';
  const pv=document.getElementById('prevRows');
  let valid=0,total=0,skipped=0;
  parsedRows.forEach(row=>{
    const a=parseAmount(colVal(row,'mAmt')),d=parseDate(colVal(row,'mDate'));
    if(d&&a!==0)valid++,total+=Math.abs(a); else skipped++;
  });
  document.getElementById('prevCt').textContent=`(${valid} valid / ${parsedRows.length} total)`;
  document.getElementById('statR').textContent=valid;
  document.getElementById('statT').textContent=S2(total);
  document.getElementById('statD').textContent=skipped;
  const sample=parsedRows.slice(0,5);
  pv.innerHTML=sample.map(row=>{
    const d=parseDate(colVal(row,'mDate'))||'?';
    const desc=colVal(row,'mDesc')||'—';
    const a=parseAmount(colVal(row,'mAmt'));
    return`<div class="prev-row"><div class="prev-dt">${d}</div><div class="prev-desc" title="${esc(desc)}">${esc(desc)}</div><div class="prev-amt ${impType==='income'?'inc-a':'exp-a'}">${impType==='income'?'+':'−'}${S2(Math.abs(a))}</div></div>`;
  }).join('');
}

/* ── Keyword-based auto-category ── */
const EXP_KW=[
  [/grab|gojek|taxi|mrt|bus|ez.link|comfortdelgro|transport/i,'Transport'],
  [/fairprice|sheng.siong|giant|cold.storage|ntuc|grocery|supermart|shop.n.save/i,'Groceries'],
  [/restaurant|cafe|café|kopi|hawker|food|mcdonald|kfc|subway|starbucks|din.tai|din tai|dining/i,'Dining Out'],
  [/netflix|spotify|steam|cinema|shaw|cathay|movie|entertainment|game/i,'Entertainment'],
  [/guardian|watsons|pharmacy|medical|polyclinic|clinic|hospital|doctor|dental/i,'Medical'],
  [/insurance|prudential|aia|great.eastern|aviva|manulife|tokio/i,'Insurance'],
  [/book|course|education|udemy|coursera|skillsfuture|training/i,'Books & Edu'],
  [/gym|fitness|yoga|spa|wellness|massage/i,'Gym / Wellness'],
  [/iras|tax/i,'Tax'],
  [/repair|renovation|plumb|electrician/i,'Repairs'],
];
const INC_KW=[
  [/salary|payroll|wages/i,'Salary'],[/dividend|div/i,'Dividends'],
  [/rental|rent.received/i,'Rental Income'],[/interest/i,'Interest'],
  [/bonus/i,'Bonus'],[/freelance|consulting/i,'Freelance'],
];

function doImport(){
  const defCatId=document.getElementById('impDefCat').value;
  let added=0,skipped=0;
  parsedRows.forEach(row=>{
    const dt=parseDate(colVal(row,'mDate'));
    const amt=parseAmount(colVal(row,'mAmt'));
    const desc=colVal(row,'mDesc')||'';
    if(!dt||amt===0){skipped++;return;}
    let catId=defCatId;
    if(impType==='expense'){
      for(const[re,name] of EXP_KW){if(re.test(desc)){const f=DB.expCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getEC(catId);
      DB.transactions.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'needs',note:desc});
    }else{
      for(const[re,name] of INC_KW){if(re.test(desc)){const f=DB.incCats.find(c=>c.name===name);if(f){catId=f.id;break;}}}
      const cat=getIC(catId);
      DB.income.push({id:uid(),date:dt,amount:Math.abs(amt),catId,type:cat?cat.type:'active',note:desc});
    }
    added++;
  });
  saveDB();closeSheet('importSheet');renderAll();
  showToast(`✓ Imported ${added}${skipped?`, skipped ${skipped}`:''}`,added>0?'ok':'err');
  parsedRows=[];stmtHdrs=[];
  document.getElementById('colMapSec').style.display='none';
}

/* ═══════════════════════════════════════════════════
   EXPORT / RESTORE
═══════════════════════════════════════════════════ */
function exportData(){
  const b=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const u=URL.createObjectURL(b);const a=document.createElement('a');
  a.href=u;a.download=`kakeibo_${new Date().toISOString().slice(0,10)}.json`;a.click();
  URL.revokeObjectURL(u);showToast('✓ Exported','ok');
}
function importBackupPrompt(){document.getElementById('backupIn').click();}
function restoreBackup(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{
    try{const d=JSON.parse(ev.target.result);if(d.transactions){DB=d;if(!DB.budgets)DB.budgets={...DEF_BUDGETS};saveDB();renderAll();showToast('✓ Restored','ok');}else showToast('Invalid file','err');}
    catch{showToast('Restore failed','err');}
  };r.readAsText(f);e.target.value='';
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let tt;
function showToast(msg,type='ok'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className=`toast ${type} on`;
  clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2500);
}

/* ═══════════════════════════════════════════════════
   MISC
═══════════════════════════════════════════════════ */
function goToday(){
  const n=new Date();const cur=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}`;
  if(months().includes(cur)){selMonth=cur;renderAll();}
}

window.addEventListener('DOMContentLoaded',()=>{
  renderAll();
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
});
document.addEventListener('touchstart',e=>{
  if(!e.target.closest('.cal-pop')&&!e.target.closest('.date-btn'))
    document.querySelectorAll('.cal-pop.on').forEach(c=>c.classList.remove('on'));
},{passive:true});
</script>

</body>
</html>
