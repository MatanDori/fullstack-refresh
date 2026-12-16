import http from "node:http";

const PORT = Number(process.env.PORT) || 3000;
const employees = [
    {
        id: 1,
        name: "Daniel Cohen",
        role: "Developer",
        department: "Development",
        isActive: true
    },
    {
        id: 2,
        name: "David Levi",
        role: "Team Lead",
        department: "Development",
        isActive: true
    }
];
const server = http.createServer((req, res) => {
    console.log({
        method: req.method,
        url: req.url
    });

    res.setHeader("Content-Type", "text/plain");

    if (req.method === "GET" && req.url === "/") {
        res.statusCode = 200;
        return res.end("Welcome to Employee Server");
    }

    if (req.method === "GET" && req.url === "/hc") {
        res.statusCode = 200;
        return res.end("Server is healthy");
    }

    if (req.method === "GET" && req.url === "/employees") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(employees));
        return;
    }

    res.statusCode = 404;
    res.end("Route not found");
});
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
