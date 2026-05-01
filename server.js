Bun.serve({
port: 5000,

fetch(req){
return new Response("hello bun server");

}
});
console.log("bun is running at http://localhost:5000");