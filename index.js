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


const a = 7;
const b = 8;

module.exports ={a,b}