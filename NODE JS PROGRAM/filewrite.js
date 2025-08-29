const fs=require('fs');

// const filename="msg.txt";
// const name="Sneha Datal";
fs.writeFileSync('msg.txt','Sneha Datal');

 const read=fs.readFileSync('msg.txt');
 console.log("file content",read)