// function connectToServer(cbfn) {
//     console.log("Connecting to server...");
//     setTimeout(() => {
//         console.log("Connected to server!");
//         cbfn();
//     }, 2000);
// }
// function fetchCourses(cbfn) {
//     console.log("Fetching courses...");
//     setTimeout(() => {
//         cbfn(["Course1", "Course2", "Course3"]);
//     }, 2000);
// }
// connectToServer(function () {
//     fetchCourses(function (data) {
//         console.log(data)
//     });
// });


// function connectToServer() {
//     console.log("connecting to server...");
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("connected to server!");
//         }, 2000);
//     })
// }

// function getCourse() {
//     console.log("fetching courses...");
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(["Course1", "Course2", "Course3"]);
//         }, 3000);
//     })
// }

// connectToServer().then(function (resphone) {
//     console.log(resphone);
//     return getCourse();
// }).then(function (courses) {
//     console.log(courses);
// })


// const a = 12
// const b = 13
// module.exports = {a, b}

// import { writeFile } from 'fs';
// writeFile("output.txt", "Hello World", (err) => {
//     if (err) {
//         console.error("Error writing to file:", err);
//     } else {
//         console.log("File written successfully!");
//     }
// });


// import { readFile } from 'fs';
// readFile("output.txt", "utf8" ,(err,data)=>{
//     if (err) {
//         console.log("Error reading file:", err);
//     }else{
//         console.log("File read successfully!",data);
//     }
// })

// const fs = require('fs');
// fs.appendFile("output.txt","Appending same text again",(err)=>{
//     if (err) {
//         console.error("Error appending to file:", err);
//     } else {
//         console.log("File appended successfully!");
//     }
// })

// const fs = require('fs');
// fs.rename("output.txt","newOutput.txt",(err)=>{
//     if (err) {
//         console.error("Error renaming file:", err);
//     } else {
//         console.log("File renamed successfully!");
//     }
// })

const fs = require('fs');
// fs.unlink("newOutput.txt",(err)=>{
//     if (err) {
//         console.error("Error deleting file:", err);
//     } else {
//         console.log("File deleted successfully!");
//     }
// }
// )
// fs.mkdir("newFolder",(err)=>{
//     if (err) {
//         console.error("Error creating folder:", err);
//     } else {
//         console.log("Folder created successfully!");
//     }
// })

// fs.readdir("newFolder",{withFileTypes:true},(err,files)=>{
//     if (err) {
//         console.error("Error reading folder:", err);    
//     } else {
//         console.log("Files in folder:", files);
//     }
// })

fs.rmdir("newFolder", { recursive: true }, (err)=>{
    if (err) {
        console.error("Error deleting folder:", err);   
    } else {
        console.log("Folder deleted successfully!");
    }   
})