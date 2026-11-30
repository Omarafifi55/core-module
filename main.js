const path =require("node:path");
const fs =require("node:fs/promises");
const fs1 =require("node:fs");
const EventEmitter = require("node:events");
const event = new EventEmitter();
console.log({Dir:__dirname});
console.log({file:__filename});
// -----------------------------

function getfilename(filename){

    console.log(path.basename(filename));
    
}
getfilename(__filename);
// ______________________________________



function buildPath(file) {
    return path.format(file);
}

const result = buildPath({
    dir: "/folder",
    name: "app",
    ext: ".js"
});

console.log(result);


// ___________________________________________
function getfile(file) {
    console.log(path.extname(file));
    
    
}
 getfile(__filename);

//  +____________________________________________


function getfile2(file) {
   const { name, ext } = path.parse(file);
    
 return console.log({Ext: ext, Name: name});
    
       
        
   
    
}
 getfile2(__filename);

//  _______________________________________
function checkPath(filePath) {

    return console.log(path.isAbsolute(filePath));
     
}

checkPath(__filename)

// ___________________________________
function joinPath(...segments) {
    return console.log(path.join(...segments));
    
}


joinPath("src", "components", "App.js");


// ___________________________________

    function resovePath(file) {
        console.log(path.resolve(file));
        
    }
    resovePath("main.js");
    // ---------------------------

    function pathJoin(path1,path2) {
        console.log(path.join(path1,path2));
        
    }
pathJoin("/folder1", "folder2/file.txt");

// _____________________________


async function deleteFile(file){
    await fs.unlink(file);
console.log(`The ${path.basename(file)} is deleted`);


}
// deleteFile("E:\\assiment\\ass2\\mmm.md");

// _____________________________________________


function createfile(file) {
   fs1.mkdirSync(file, { recursive: true });
console.log("Success");
    
}
 
// createfile("E:\\assiment\\ass2\\");


// _____________________________________________


event.on("start",()=>{console.log("Welcome event triggered!");
});

event.emit("start")
// ________________________

event.on("login",(username)=>{

    console.log(`User logged in: ${username}`);
    
})
event.emit("login","omar");

// ________________________


const file3=path.resolve("user.txt");


function readfile(file) {
   const data = fs1.readFileSync(file,"utf-8");
    console.log(data);
    
}

readfile(file3);
// _________________________
async function writeAsync(filePath, content) {
    await fs.writeFile(filePath,content)
}
// writeAsync(file3,"omar afifi2222")

// ___________________________

function checkDirectory(folderPath) {
    console.log(fs1.existsSync(folderPath) && fs1.statSync(folderPath).isDirectory());
}
checkDirectory("/main.js")
// ____________________________
const os = require("node:os");
const { buffer } = require("node:stream/consumers");

function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getSystemInfo());
// ________________________
const read = fs1.createReadStream(file3, {
    encoding: "utf8",
    highWaterMark: 4
});
// read.on("data",(chunck)=>{console.log(chunck)}
// );

// _________________________________

function copyFile(source, destination) {
    const read = fs1.createReadStream(source);
    const write = fs1.createWriteStream(destination);


    write.on("finish", () => {
        console.log("File copied using streams");
    });
}
copyFile(file3, "./copy.txt");

// ________________________________
const zlib = require("node:zlib");
function compressFile(source, destination) {
    const read = fs1.createReadStream(source);
    const write = fs1.createWriteStream(destination);

    const compress = zlib.createGzip();

    read.pipe(compress).pipe(write);

    write.on("finish", () => {
        console.log("File compressed successfully!");
    });
}

// compressFile(file3, "./data.txt.gz");
