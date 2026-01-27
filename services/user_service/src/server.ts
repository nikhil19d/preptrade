import app from "./app";

app.listen(process.env.USER_SERVICE_PORT, () => console.log(`listening at port ${process.env.USER_SERVICE_PORT}`));
