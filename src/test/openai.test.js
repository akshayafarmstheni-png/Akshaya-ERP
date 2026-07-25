require("dotenv").config();

const {askAI} = require("../services/openai.service");


async function test(){

    const result = await askAI(
        "Give sales follow up suggestion for a dairy customer"
    );

    console.log(result);

}

test();