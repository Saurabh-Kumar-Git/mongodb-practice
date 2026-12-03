//display emps details who are hired after the year 1980 without using new date()
db.emp.aggregate([
    {
        $addFields: { joinYear: { $year: "$hiredate" } }
    },
    {
        $match: { joinYear: { $gt: 1980 } }
    }
]);

//display emps details who are hired in the month of december without using new date()
db.emp.aggregate([
    {
        $addFields: { joinMonth: { $month: "$hiredate" } }
    },
    {
        $match: { joinMonth: 12 }
    }
]);

//display emps details who joined on 17th of every month without using new date()
db.emp.aggregate([
    {
        $addFields: { joinDay: { $dayOfMonth: "$hiredate" } }
    },
    {
        $match: { joinDay: 17 }
    }
]);

//Display the ename and hiredate of employees who were hired on a Monday.
db.emp.aggregate([
    {
        $addFields: {
            hireDay: { $dayOfWeek: "$hiredate" }
        }
    },
    {
        $match: {
            hireDay: 2
        }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            hiredate: 1
        }
    }
]);