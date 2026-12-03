// ? self join

//display emp name and his mgr name
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $project: {
            ename: 1,
            _id: 0,
            manager: "$manager.ename",
            mgr: 1,
            mgr_empno: "$manager.empno"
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

//display each emp's sal along with their mgr's sal 
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager_details"
        }
    },
    {
        $unwind: "$manager_details"
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            magr_name: "$manager_details.ename",
            mgr_sal: "$manager_details.sal"
        }
    }
]);

//find emp whose manager works as manager
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager_details"
        }
    },
    {
        $unwind: "$manager_details"
    },
    {
        $match: { "manager_details.job": 'manager' }
    },
    {
        $project: {
            ename: 1,
            mgr_name: "$manager_details.ename",
            mgr_job: "$manager_details.job"
        }
    }
]);

// find emp whose sal greater than their mgr's sal 
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: {
                $gt: ["$sal", "$manager.sal"]
            }
        }
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            mgr_name: "$manager.ename",
            mgr_sal: "$manager.sal"
        }
    }
]);

//find emp who work in a diff dept from their manager
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: { $ne: ["$deptno", "$manager.deptno"] }
        }
    },
    {
        $project: {
            ename: 1,
            deptno: 1,
            mgr_name: "$manager.ename",
            mgr_dept: "$manager.deptno"
        }
    }
]);

//display emps who report directly to king
db.emp.aggregate([
    {
        $lookup: {
            from: 'emp',
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: '$manager'
    },
    {
        $match: { "manager.ename": 'king' }
    },
    {
        $project: {
            ename: 1,
            mgr_name: '$manager.ename'
        }
    }
]);

//find emps whose job title is the same as their mgr's job title
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: { $eq: ["$job", "$manager.job"] }
        }
    },
    {
        $project: {
            ename: 1,
            job: 1,
            mgr_name: "$manager.ename",
            mgr_job: "$manager.job"
        }
    }
]);

//find emps who earn less than their manager but more than 2000
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: {
                $lt: ["$sal", "$manager.sal"]
            },
            sal: { $gt: 2000 }
        }
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            mgr_name: "$manager.ename",
            mgr_sal: "$manager.sal"
        }
    }
]);

db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: {
                $lt: ["$sal", "$manager.sal"]
            }, sal: { $gt: 2000 }
        }
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            mgr_name: "$manager.ename",
            mgr_sal: "$manager.sal"
        }
    }
]);

// find emps who work in the same dept as their manager
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $match: {
            $expr: { $eq: ["$deptno", "$manager.deptno"] }
        }
    },
    {
        $project: {
            ename: 1,
            deptno: 1,
            mgr_name: "$manager.ename",
            mgr_dept: "$manager.deptno"
        }
    }
]);

// display ename mgr name and mgr'mgr name
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as: "manager"
        }
    },
    {
        $unwind: "$manager"
    },
    {
        $lookup: {
            from: "emp",
            localField: "manager.mgr",
            foreignField: "empno",
            as: "mgr_mgr"
        }
    },
    {
        $unwind: "$mgr_mgr"
    },
    {
        $project: {
            _id:0,
            ename: 1,
            mgr_name: "$manager.ename",
            mgr_mgr_name: "$mgr_mgr.ename"
        }
    }
]);

////display emps earning more than 2000 along with their dept names

db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as : "dept_details"
       }
    },
    
    {
        $match: {
            sal: { $gt: 2000 },
             
        }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal:1,
            deptname: "dept_details.dname",
            
        }
    }
])

//// display emps who earn more than their  depts avg sal

db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "department"
        }
    },
    {
        $unwind: "$department"
    },
    {
        $group: {
            _id: ""
        }
    },
    {
        $match: {
            $expr: ["$sal"]
        }
    }
]);

