// mainly self join assignment 


//display emps working in dallas whose mgrs work in new york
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
            $match: {
                "dept_details.loc": "dallas"
            }
        },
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
                from: "dept",
                localField: "manager.deptno",
                foreignField: "deptno",
                as: "mgr_dept_details"
            }
        },
        {
            $unwind: "$mgr_dept_details"
        },
        {
            $match: {
                "mgr_dept_details.loc": "new york"
            }
        },
        {
            $project: {
                _id: 0,
                ename: 1,
                location: "$dept_details.loc",
                mgr_name: "$manager.ename",
                mgr_loc: "$mgr_dept_details.loc"
            }
        }
    ]);

//displays emps whose mgr'mgr belong to the same dept as the employee's manager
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
            as: 'mgr_mgr'
        }
    },
    {
        $unwind: "$mgr_mgr"
    },
    {
        $match: {
            $expr: { $eq: ["$manager.deptno", "$mgr_mgr.deptno"] }
        }
    },
    {
        $project: {
            ename: 1,
            deptno: 1,
            mgr_name: "$manager.ename",
            mgr_deptno: "$manager.deptno",
            mgr_mgr_name: "$mgr_mgr.ename",
            mgr_mgr_deptno: "$mgr_mgr.deptno"
        }
    }
]);

// display emps whose mgr's mgr has the same sal as the emp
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
        $match: {
            $expr: { $eq: ["$sal", "$mgr_mgr.sal"] }
        }
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            mgr_mgr_name: "$mgr_mgr.ename",
            mgr_mgr_sal: "$mgr_mgr.sal"
        }
    }
]);

// display emps whose sal is greater than their mgr's sal and their magr's sal is less than their mgr's sal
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
        $match: {
            $expr: { $and: [{ $gt: ["$sal", "$manager.sal"] }, { $lt: ["$manager.sal", "$mgr_mgr.sal"] }] }
        }
    },
    {
        $project: {
            ename: 1,
            sal: 1,
            mgr_name: "$manager.ename",
            mgr_sal: '$manager.sal',
            mgr_mgr_name: "$mgr_mgr.ename",
            mgr_mgr_sal: "$mgr_mgr.sal",
        }
    }
]);
