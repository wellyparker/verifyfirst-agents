import {runAgents} from "./checker.js";
export class App{static page={checkClaim:(text)=>runAgents(text),getState:()=>({service:"VerifyFirst Agents",capabilities:["check_claim"],limits:["team identity","audits","liquidity","off-chain claims"]})}}
