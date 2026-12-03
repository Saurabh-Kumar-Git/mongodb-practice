//display emps whose dept name starts with letter s 
db.dept.aggregate([
    {
        $match: { dname: { $regex: /^s.*/ } }
    },
    {
        $lookup: {
            from: "emp",
            localField: "deptno",
            foreignField: "deptno",
            as: "emp_details"
        }
    },
    {
        $unwind: "$emp_details"
    },
    {
        $project: {
            _id: 0,
            emp_details: 1,
            dname: 1
        }
    }
]);

//display the avg sal of emp in each dept
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $project: {
            deptno: "$_id",
            _id: 0,
            avgSal: 1
        }
    }
]);

//display emps earning more than 2000 along with their dept names
db.emp.aggregate([
    {
        $match: { sal: { $gt: 2000 } }
    },
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details"
        }
    },
    {
        $unwind: "$dept_details"
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1,
            dname: "$dept_details.dname"
        }
    }
]);

//display emps working in dallas who earn more than 1000.
db.emp.aggregate([
    {
        $match: { sal: { $gt: 1000 } }
    },
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details"
        }
    },
    {
        $unwind: "$dept_details"
    },
    {
        $match: { "dept_details.loc": 'dallas' }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1,
            loc: "$dept_details.loc"
        }
    }
]);

//display emps working in new york or chicago
db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details"
        }
    },
    {
        $unwind: "$dept_details"
    },
    {
        $match: { "dept_details.loc": { $in: ['new york', 'chicago'] } }
    },
    {
        $project: {
            _id: 0,
            empno: 1,
            ename: 1,
            job: 1,
            mgr: 1,
            hiredate: 1,
            sal: 1,
            comm: 1,
            deptno: 1,
            loc: "$dept_details.loc"
        }
    }
]);

// display emps who earn more than their  depts avg sal

//done with self join
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $lookup: {
            from: "emp",
            localField: "_id",
            foreignField: "deptno",
            as: "emp_details"
        }
    },
    {
        $unwind: "$emp_details"
    },
    {
        $match: {
            $expr: {
                $gt: ["$emp_details.sal", "$avgSal"]
            }
        }
    },
    {
        $project: {
            _id: 0,
            ename: "$emp_details.ename",
            sal: "$emp_details.sal",
            deptno: "$emp_details.deptno"
        }
    }
]);

db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details"
        }
    },
    {
        $unwind: '$dept_details'
    },
    {
        $group: {
            _id: "$dept_details.dname",
            avgSal: { $avg: "$sal" },
            employees: { $push: "$$ROOT" }
        }
    },
    {
        $unwind: '$employees'
    },
    {
        $match: {
            $expr: {
                $gt: ["$employees.sal", "$avgSal"],
            }
        }
    },
    {
        $project: {
            _id: 0,
            ename: "$employees.ename",
            dname: "$_id",
            sal: "$employees.sal",
            avgSal: 1
        }
    }
]);

//display depts with an avg sal greater than 2000.
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $match: { avgSal: { $gt: 2000 } }
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            avgSal: 1
        }
    }
]);