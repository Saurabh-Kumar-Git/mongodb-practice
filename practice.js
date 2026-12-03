//Display employees who earn more than their manager and also earn the second-highest distinct salary in their department.
db.emp.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "mgr",
            foreignField: "empno",
            as:"manager"
        }
    },
    {
        $unwind:"$manager"
    },
    {
        $match: {
            $expr:{$gt:[,"$sal","$manager.sal"]}
        }
    }
])