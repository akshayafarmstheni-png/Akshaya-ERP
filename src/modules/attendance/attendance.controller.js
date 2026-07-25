const attendanceService = require("./attendance.service");

class AttendanceController {

    /*
    |--------------------------------------------------------------------------
    | CRUD
    |--------------------------------------------------------------------------
    */

    async create(req, res, next) {

        try {

            const attendance = await attendanceService.create(req.body);

            return res.status(201).json({
                success: true,
                message: "Attendance created successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async findAll(req, res, next) {

        try {

            const attendances = await attendanceService.findAll(req.query);

            return res.json({
                success: true,
                data: attendances
            });

        } catch (error) {

            next(error);

        }

    }

    async findById(req, res, next) {

        try {

            const attendance = await attendanceService.findById(req.params.id);

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async update(req, res, next) {

        try {

            const attendance = await attendanceService.update(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: "Attendance updated successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async delete(req, res, next) {

        try {

            await attendanceService.delete(req.params.id);

            return res.json({
                success: true,
                message: "Attendance deleted successfully."
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Lookup
    |--------------------------------------------------------------------------
    */

    async findByAttendanceNumber(req, res, next) {

        try {

            const attendance = await attendanceService.findByAttendanceNumber(
                req.params.attendanceNumber
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async findByEmployee(req, res, next) {

        try {

            const attendance = await attendanceService.findByEmployee(
                req.params.employeeId
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async findByDate(req, res, next) {

        try {

            const attendance = await attendanceService.findByDate(
                req.query.date
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async dailyAttendance(req, res, next) {

        try {

            const attendance = await attendanceService.dailyAttendance(
                req.query.date
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async monthlyAttendance(req, res, next) {

        try {

            const attendance = await attendanceService.monthlyAttendance(
                req.params.employeeId,
                req.query.year,
                req.query.month
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async lateArrivals(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await attendanceService.lateArrivals()
            });

        } catch (error) {

            next(error);

        }

    }

    async earlyLeaving(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await attendanceService.earlyLeaving()
            });

        } catch (error) {

            next(error);

        }

    }

    async overtimeEmployees(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await attendanceService.overtimeEmployees()
            });

        } catch (error) {

            next(error);

        }

    }

    async absentEmployees(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await attendanceService.absentEmployees(
                    req.query.date
                )
            });

        } catch (error) {

            next(error);

        }

    }

    async pendingRegularization(req, res, next) {

        try {

            return res.json({
                success: true,
                data: await attendanceService.pendingRegularization()
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Attendance Actions
    |--------------------------------------------------------------------------
    */

    async checkIn(req, res, next) {

        try {

            const attendance = await attendanceService.checkIn(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Check-in successful.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async checkOut(req, res, next) {

        try {

            const attendance = await attendanceService.checkOut(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Check-out successful.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async updateBreak(req, res, next) {

        try {

            const attendance = await attendanceService.updateBreak(
                req.params.id,
                req.body.breakMinutes
            );

            return res.json({
                success: true,
                message: "Break updated successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async updateOvertime(req, res, next) {

        try {

            const attendance = await attendanceService.updateOvertime(
                req.params.id,
                req.body.overtimeMinutes
            );

            return res.json({
                success: true,
                message: "Overtime updated successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async updateLateMinutes(req, res, next) {

        try {

            const attendance = await attendanceService.updateLateMinutes(
                req.params.id,
                req.body.lateMinutes
            );

            return res.json({
                success: true,
               message: "Late minutes updated successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async updateEarlyLeaving(req, res, next) {

        try {

            const attendance = await attendanceService.updateEarlyLeaving(
                req.params.id,
                req.body.earlyLeavingMinutes
            );

            return res.json({
                success: true,
                message: "Early leaving updated successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Regularization
    |--------------------------------------------------------------------------
    */

    async regularizationRequest(req, res, next) {

        try {

            const attendance = await attendanceService.regularizationRequest(
                req.params.id
            );

            return res.json({
                success: true,
                message: "Regularization request submitted.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async approveRegularization(req, res, next) {

        try {

            const attendance = await attendanceService.approveRegularization(
                req.params.id,
                req.body.approverId
            );

            return res.json({
                success: true,
                message: "Regularization approved successfully.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    async rejectRegularization(req, res, next) {

        try {

            const attendance = await attendanceService.rejectRegularization(
                req.params.id,
                req.body.approverId,
                req.body.remarks
            );

            return res.json({
                success: true,
                message: "Regularization rejected.",
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | Reports
    |--------------------------------------------------------------------------
    */

    async payrollSummary(req, res, next) {

        try {

            const summary = await attendanceService.payrollSummary(
                req.params.employeeId,
                req.query.year,
                req.query.month
            );

            return res.json({
                success: true,
                data: summary
            });

        } catch (error) {

            next(error);

        }

    }

    async statistics(req, res, next) {

        try {

            const statistics = await attendanceService.statistics();

            return res.json({
                success: true,
                data: statistics
            });

        } catch (error) {

            next(error);

        }

    }

    async search(req, res, next) {

        try {

            const attendance = await attendanceService.search(
                req.query.keyword
            );

            return res.json({
                success: true,
                data: attendance
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new AttendanceController();