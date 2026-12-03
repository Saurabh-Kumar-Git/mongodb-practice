// ?pipeline

//display emps who is earning same as scott
db.emp.aggregate([
    {
        $match: { ename: "scott" }
    },
    {
        $lookup: {
            from: "emp",
            let: { scottSal: "$sal", scottId: "$_id" },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [{ $eq: ["$$scottSal", "$sal"] }, { $ne: ["$$scottId", "$_id"] }]
                        }
                    }
                }
            ],
            as: "same_sal_as_scott"
        }
    }
]);

// display ems who joined in the same year as allen
db.emp.aggregate([
    {
        $match: { ename: 'allen' }
    },
    {
        $lookup: {
            from: "emp",
            let: { joinYear: { $year: "$hiredate" }, allenId: "$_id" },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$$joinYear", { $year: "$hiredate" }] },
                                { $ne: ["$$allenId", "$_id"] }
                            ]
                        }
                    }
                }
            ],
            as: 'same_year_as_allen'
        }
    }
]);

// display emps who have the same job as allen but work in a different dept
db.emp.aggregate([
    {
        $match: { ename: 'allen' }
    },
    {
        $lookup: {
            from: "emp",
            let: { allen_Job: "$job", allenId: "$_id", allen_dept: "$deptno" },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$$allen_Job", "$job"] },
                                { $ne: ["$$allenId", "$_id"] },
                                { $ne: ["$$allen_dept", "$deptno"] }
                            ]
                        }
                    }
                }
            ],
            as: "same_job_as_allen_but_diff_dept"
        }
    }
]);

// display emps who work in the same dept as blake but have a diff job
db.emp.aggregate([
    {
        $match: { ename: "blake" }
    },
    {
        $lookup: {
            from: "emp",
            let: { blake_dept: "$deptno", blake_id: "$_id", blake_job: "$job" },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$$blake_dept", "$deptno"] },
                                { $ne: ["$$blake_id", "$_id"] },
                                { $ne: ["$$blake_job", "$job"] }
                            ]
                        }
                    }
                }
            ],
            as: "same_dept_as_blake_but_diff_job"
        }
    }
]);