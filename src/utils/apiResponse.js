class ApiResponse {

    static success(res, data = null, message = "Success") {

        return res.status(200).json({

            success: true,

            message,

            data

        });

    }

    static created(res, data = null, message = "Created Successfully") {

        return res.status(201).json({

            success: true,

            message,

            data

        });

    }

}

module.exports = ApiResponse;