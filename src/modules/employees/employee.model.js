const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(

{

    /*
    |--------------------------------------------------------------------------
    | Company Information
    |--------------------------------------------------------------------------
    */

    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },

    branch: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Branch",
        required: true
    },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: true
    },

    designation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Designation",
        required: true
    },

    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    /*
    |--------------------------------------------------------------------------
    | Employee Details
    |--------------------------------------------------------------------------
    */

    employeeCode: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    employeeNumber: {
        type: String,
        default: ""
    },

    firstName: {
        type: String,
        required: true,
        trim: true
    },

    middleName: {
        type: String,
        default: ""
    },

    lastName: {
        type: String,
        default: ""
    },

    fullName: {
        type: String,
        default: ""
    },

    gender: {
        type: String,
        enum: [
            "Male",
            "Female",
            "Other"
        ],
        default: "Male"
    },

    maritalStatus: {
        type: String,
        enum: [
            "Single",
            "Married",
            "Divorced",
            "Widowed"
        ],
        default: "Single"
    },

    bloodGroup: {
        type: String,
        default: ""
    },

    dateOfBirth: {
        type: Date
    },

    joiningDate: {
        type: Date,
        required: true
    },

    confirmationDate: {
        type: Date,
        default: null
    },

    relievingDate: {
        type: Date,
        default: null
    },

    probationMonths: {
        type: Number,
        default: 6
    },

    employmentType: {
        type: String,
        enum: [
            "Permanent",
            "Contract",
            "Intern",
            "Consultant",
            "Temporary"
        ],
        default: "Permanent"
    },

    employeeStatus: {
        type: String,
        enum: [
            "ACTIVE",
            "INACTIVE",
            "ON_LEAVE",
            "RESIGNED",
            "TERMINATED"
        ],
        default: "ACTIVE"
    },

    /*
    |--------------------------------------------------------------------------
    | Contact Information
    |--------------------------------------------------------------------------
    */

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    officialEmail: {
        type: String,
        default: ""
    },

    mobile: {
        type: String,
        required: true
    },

    alternateMobile: {
        type: String,
        default: ""
    },

    phone: {
        type: String,
        default: ""
    },

    emergencyContactName: {
        type: String,
        default: ""
    },

    emergencyContactNumber: {
        type: String,
        default: ""
    },

    emergencyRelationship: {
        type: String,
        default: ""
    },

    /*
    |--------------------------------------------------------------------------
    | Address
    |--------------------------------------------------------------------------
    */

    addressLine1: {
        type: String,
        default: ""
    },

    addressLine2: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    district: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    },

    pincode: {
        type: String,
        default: ""
    },

    permanentAddressLine1: {
        type: String,
        default: ""
    },

    permanentAddressLine2: {
        type: String,
        default: ""
    },

    permanentCity: {
        type: String,
        default: ""
    },

    permanentDistrict: {
        type: String,
        default: ""
    },

    permanentState: {
        type: String,
        default: ""
    },

    permanentCountry: {
        type: String,
        default: "India"
    },

    permanentPincode: {
        type: String,
        default: ""
    },
        /*
    |--------------------------------------------------------------------------
    | Salary Information
    |--------------------------------------------------------------------------
    */

    basicSalary: {
        type: Number,
        default: 0
    },

    grossSalary: {
        type: Number,
        default: 0
    },

    netSalary: {
        type: Number,
        default: 0
    },

    annualCTC: {
        type: Number,
        default: 0
    },

    salaryType: {
        type: String,
        enum: [
            "Monthly",
            "Daily",
            "Hourly"
        ],
        default: "Monthly"
    },

    paymentMode: {
        type: String,
        enum: [
            "Bank Transfer",
            "Cash",
            "Cheque",
            "UPI"
        ],
        default: "Bank Transfer"
    },

    /*
    |--------------------------------------------------------------------------
    | Bank Details
    |--------------------------------------------------------------------------
    */

    bankName: {
        type: String,
        default: ""
    },

    accountHolderName: {
        type: String,
        default: ""
    },

    accountNumber: {
        type: String,
        default: ""
    },

    ifscCode: {
        type: String,
        default: ""
    },

    branchName: {
        type: String,
        default: ""
    },

    upiId: {
        type: String,
        default: ""
    },

    /*
    |--------------------------------------------------------------------------
    | Government IDs
    |--------------------------------------------------------------------------
    */

    aadhaarNumber: {
        type: String,
        default: ""
    },

    panNumber: {
        type: String,
        default: ""
    },

    passportNumber: {
        type: String,
        default: ""
    },

    passportExpiry: {
        type: Date,
        default: null
    },

    drivingLicenseNumber: {
        type: String,
        default: ""
    },

    drivingLicenseExpiry: {
        type: Date,
        default: null
    },

    voterId: {
        type: String,
        default: ""
    },

    /*
    |--------------------------------------------------------------------------
    | PF / ESI
    |--------------------------------------------------------------------------
    */

    pfApplicable: {
        type: Boolean,
        default: true
    },

    pfNumber: {
        type: String,
        default: ""
    },

    uanNumber: {
        type: String,
        default: ""
    },

    esiApplicable: {
        type: Boolean,
        default: false
    },

    esiNumber: {
        type: String,
        default: ""
    },

    /*
    |--------------------------------------------------------------------------
    | Reporting Structure
    |--------------------------------------------------------------------------
    */

    reportingManager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    leaveApprover: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    attendanceApprover: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    /*
    |--------------------------------------------------------------------------
    | Shift Details
    |--------------------------------------------------------------------------
    */

    shiftName: {
        type: String,
        default: "General"
    },

    weeklyOff: {
        type: String,
        default: "Sunday"
    },

    officeStartTime: {
        type: String,
        default: "09:00"
    },

    officeEndTime: {
        type: String,
        default: "18:00"
    },

    /*
    |--------------------------------------------------------------------------
    | Education
    |--------------------------------------------------------------------------
    */

    highestQualification: {
        type: String,
        default: ""
    },

    specialization: {
        type: String,
        default: ""
    },

    university: {
        type: String,
        default: ""
    },

    yearOfPassing: {
        type: Number,
        default: null
    },

    /*
    |--------------------------------------------------------------------------
    | Experience
    |--------------------------------------------------------------------------
    */

    previousCompany: {
        type: String,
        default: ""
    },

    previousDesignation: {
        type: String,
        default: ""
    },

    totalExperience: {
        type: Number,
        default: 0
    },

    relevantExperience: {
        type: Number,
        default: 0
    },

    /*
    |--------------------------------------------------------------------------
    | Skills
    |--------------------------------------------------------------------------
    */

    skills: [{
        type: String
    }],

    languages: [{
        type: String
    }],

    certifications: [{
        type: String
    }],

    /*
    |--------------------------------------------------------------------------
    | Documents
    |--------------------------------------------------------------------------
    */

    profilePhoto: {
        type: String,
        default: ""
    },

    aadhaarDocument: {
        type: String,
        default: ""
    },

    panDocument: {
        type: String,
        default: ""
    },

    resume: {
        type: String,
        default: ""
    },

    joiningLetter: {
        type: String,
        default: ""
    },

    relievingLetter: {
        type: String,
        default: ""
    },

    experienceCertificates: [{
        type: String
    }],

    additionalDocuments: [{
        type: String
    }],
        /*
    |--------------------------------------------------------------------------
    | Medical Information
    |--------------------------------------------------------------------------
    */

    medicalConditions: {
        type: String,
        default: ""
    },

    allergies: {
        type: String,
        default: ""
    },

    disability: {
        type: String,
        default: ""
    },

    bloodDonor: {
        type: Boolean,
        default: false
    },

    /*
    |--------------------------------------------------------------------------
    | Family Information
    |--------------------------------------------------------------------------
    */

    fatherName: {
        type: String,
        default: ""
    },

    motherName: {
        type: String,
        default: ""
    },

    spouseName: {
        type: String,
        default: ""
    },

    numberOfChildren: {
        type: Number,
        default: 0
    },

    /*
    |--------------------------------------------------------------------------
    | Attendance Settings
    |--------------------------------------------------------------------------
    */

    biometricId: {
        type: String,
        default: ""
    },

    attendanceRequired: {
        type: Boolean,
        default: true
    },

    overtimeEligible: {
        type: Boolean,
        default: false
    },

    workLocation: {
        type: String,
        default: "Office"
    },

    /*
    |--------------------------------------------------------------------------
    | Approval Workflow
    |--------------------------------------------------------------------------
    */

    expenseApprover: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    purchaseApprover: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    salesApprover: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        default: null
    },

    /*
    |--------------------------------------------------------------------------
    | Login Information
    |--------------------------------------------------------------------------
    */

    lastLogin: {
        type: Date,
        default: null
    },

    loginEnabled: {
        type: Boolean,
        default: true
    },

    remarks: {
        type: String,
        default: ""
    },

    /*
    |--------------------------------------------------------------------------
    | Audit Information
    |--------------------------------------------------------------------------
    */

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    /*
    |--------------------------------------------------------------------------
    | Soft Delete
    |--------------------------------------------------------------------------
    */

    isDeleted: {
        type: Boolean,
        default: false
    },

    deletedAt: {
        type: Date,
        default: null
    },

    deletedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }

},
{
    timestamps: true,
    versionKey: false
});

/*
|--------------------------------------------------------------------------
| Indexes
|--------------------------------------------------------------------------
*/

EmployeeSchema.index({ employeeCode: 1 });
EmployeeSchema.index({ employeeNumber: 1 });
EmployeeSchema.index({ company: 1 });
EmployeeSchema.index({ branch: 1 });
EmployeeSchema.index({ department: 1 });
EmployeeSchema.index({ designation: 1 });
EmployeeSchema.index({ role: 1 });
EmployeeSchema.index({ user: 1 });
EmployeeSchema.index({ reportingManager: 1 });
EmployeeSchema.index({ employeeStatus: 1 });
EmployeeSchema.index({ email: 1 });
EmployeeSchema.index({ mobile: 1 });
EmployeeSchema.index({ aadhaarNumber: 1 });
EmployeeSchema.index({ panNumber: 1 });

module.exports = mongoose.model(
    "Employee",
    EmployeeSchema
);