// Santa's excuse for delivering the wrong gift.
const fs=require("fs");const path=require("path");const excuseLine="I brought coal. Your wishlist autocorrected to 'cold'.";const destinationDir=process.env.MAKEFUN_OUTPUT_DIR||"/output";fs.mkdirSync(destinationDir,{recursive:true});fs.writeFileSync(path.join(destinationDir,"entry.txt"),excuseLine+"\n","utf8");console.log(excuseLine);
