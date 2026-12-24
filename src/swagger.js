import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "feedback",
      version: "1.0.0",
      description: "this is feedback api",
    },
  },
  apis: ["./src/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;