import os from "os";
import cluster from "cluster";
import express from "express";

const cpus = os.cpus().length; // total number of cpus

const port = 3000;

try {
  // if the process is start by user then run another n number of precess where n = number of cpus
  // cluster.isPrimary, true if the process start by the user and false if the process start by another process
  if (cluster.isPrimary) {
    console.log(`this is the primary process that is running ${process.pid}`);

    // start number of same process as having the number of cpus
    for (let i = 0; i < cpus; i++) {
      cluster.fork(); // this is called workers (similar processes)
    }

    //if one of the worker died or exit create another one
    cluster.on("exit", (worker, code, signal) => {
      console.log(`Worder ${worker.process.pid} is died`);
      // create another worker
      cluster.fork();
    });
  } else {
    // run the application
    const app = express();

    app.get("/", (req, res) => {
      res.status(200).json({
        processHandelBy: process.pid,
        messag: "hello motorola",
      });
    });

    app.listen(port);
  }
} catch (error) {
  console.log("programmer fail");
  console.log(error);
}

