
const RED=[[/guaranteed|pasti (cuan|untung|profit)|100% (profit|aman)/i,"Guaranteed-profit claim"],[/100x|1000x|to the moon|moonshot/i,"Extreme-return hype"],[/seed phrase|private key|mnemonic|otp|kode verifikasi/i,"Asks for secrets — never share"],[/send (me )?(usdt|bnb|eth|sol)|kirim (usdt|bnb|eth|sol)|deposit dulu|top ?up dulu/i,"Asks you to send funds first"],[/limited time|only today|hari ini saja|buruan|act now/i,"Urgency pressure"],[/free money|uang gratis|claim now|klaim sekarang/i,"Free-money bait"]];
export function runAgents(input){
 const text=(input||"").trim();
 const urls=[...text.matchAll(/https?:\/\/[^\s)]+/gi)].map(m=>m[0]);
 const evm=[...text.matchAll(/0x[a-fA-F0-9]{40}/g)].map(m=>m[0]);
 const sol=[...text.matchAll(/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g)].map(m=>m[0]).filter(x=>!evm.includes(x));
 const scout={input:text,urls,evmAddresses:evm,solanaLikeAddresses:sol,wordCount:text?text.split(/\s+/).length:0};
 const flags=RED.filter(([re])=>re.test(text)).map(([,label])=>label);
 const verified=[],unverified=[];
 if(urls.length)verified.push("Source URL present: "+urls.join(", ")); else unverified.push("No source URL provided");
 if(evm.length||sol.length)verified.push("Address format present (format only, ownership/contract not proven)"); else unverified.push("No contract/mint address provided");
 verified.push("Ran locally in browser; no wallet signing requested");
 unverified.push("Team identity, audits, liquidity and off-chain claims are not checked by this demo");
 let score=flags.length*25+(urls.length?0:15)+((evm.length||sol.length)?0:15);
 score=Math.min(100,score);
 const verdict=score>=60?"HIGH RISK — do not send funds":score>=30?"CAUTION — verify from official sources":"LOWER RISK SIGNALS — still verify independently";
 const trace=[{agent:"scout",did:"Parsed URLs, addresses and wording"},{agent:"verifier",did:"Separated verified facts from unverified claims; scored red flags"},{agent:"explainer",did:"Explained the result in Indonesian and English"}];
 const explainer={id:`Hasil: ${verdict}. Skor risiko ${score}/100. ${verified.length} fakta terverifikasi, ${unverified.length} hal belum terverifikasi. Jangan kirim dana, seed phrase, atau OTP berdasarkan klaim ini.`,en:`Result: ${verdict}. Risk score ${score}/100. ${verified.length} verified facts, ${unverified.length} unverified items. Do not send funds, a seed phrase, or an OTP based on this claim.`};
 return {scout,verifier:{verified,unverified,redFlags:flags,riskScore:score,verdict},explainer,trace};
}
if(typeof window!=="undefined"){window.VerifyFirst={runAgents};}
