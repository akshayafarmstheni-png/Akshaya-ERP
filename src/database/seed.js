const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("../config/database");

const Role = require("../models/Role");

async function seed() {

    await connectDB();

    const roles = [

        {
            name: "SUPER_ADMIN",
            displayName: "Super Admin",
            priority: 1
        },

        {
            name: "ADMIN",
            displayName: "Admin",
            priority: 2
        },

        {
            name: "MANAGER",
            displayName: "Manager",
            priority: 3
        },

        {
            name: "MAKER",
            displayName: "Maker",
            priority: 4
        },

        {
            name: "CHECKER",
            displayName: "Checker",
            priority: 5
        },

        {
            name: "APPROVER",
            displayName: "Approver",
            priority: 6
        }

    ];

    for (const role of roles) {

        await Role.updateOne(
            { name: role.name },
            role,
            { upsert: true }
        );

    }

    console.log("Roles Seeded Successfully");

    mongoose.connection.close();

}

seed();