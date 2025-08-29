const os=require("os");
console.log("My system information:");
console.log("os platform:",os.platform());
console.log("os type:",os.type());
console.log("os architecture:",os.arch());
console.log("os cpu:",os.cpus().length);
console.log("Total memory:",os.totalmem());
console.log("free memory:",os.freemem());

