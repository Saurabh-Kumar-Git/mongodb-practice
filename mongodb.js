// basic commands of mongodb:
//create db:
//use dbName
//use flipkart;

//create collection:
db.createCollection("mobile");

// to insert data:
// 1.insertOne({}) : to insert single document
db.mobile.insertOne({ name: "iphone 18 pro", price: 180000, colour: "purple" });

//2.insert many([{},{}]) : to insert multiple
db.mobile.insertMany([{ name: "iphone 18 pro", price: 180000, colour: "purple" }, { name: "iphone 18 pro", price: 180000, colour: "purple" }]);

//? capped collection:
db.createCollection("jspider", { capped: true, max: 3, size: 10000 });

db.jspider.insertMany([{ name: "abc",age:21},
    { name: "pqr", age: 21 },
    {name: "xyz", age: 21},
])

db.jspider.insertOne({ name: "lmn", age: 21 })
//we are inserting more than the cap,so first inserted will be vanished. it follows fifo.

// to read db
//show dbs

//to see data:
//1.findOne()    returns one document only
//2.find() returns multiple doc upto 20 in one batch

//db.collectioname.findOne({})
//db.emp.findOne({})

//db.collectionname.find({})
//db.emp.find()

db.emp.findOne({ name: 'smith' }); //returns only first data where it matches condition
db.emp.find({ name: 'smith' }); //returns multiple doc where matches condion(up to 20)

// ! update:
// database name can not be modified

// ? to modify collection
//db.cn.renameCollection("new collection name")

// ? to update data:
// db.cn.updateOne()/db.cn.updateMany()

// !delete
// db.cn.deleteOne()/ db.cn.deleteMany();
db.phones.deleteOne({})
db.phones.deleteOne({ name: "sansung s23" });


// ? to delete collection:
db.cn.drop()
db.phones.drop()

// ? to delete database:
db.dropDatabase();






//?operators:

//? Query Operators:
//display emp details of allen
db.emp.find({ ename: { $eq: 'allen' } });
//or
db.emp.find({ emp: 'allen' });

//display emp details who are earning less than 3000
db.emp.find({ sal: { $lt: 3000 } });

//display emp details except king
db.emp.find({ ename: { $ne: 'king' } });

//dis emp details who are earning 3000 and 800
db.emp.find({ sal: { $in: [3000, 800] } });

// 1.find all emp whose sal is >2500
db.emp.find({ sal: { $gt: 2500 } });

// 2.find all emp whose sal is <1250
db.emp.find({ sal: { $lt: 1250 } });

//3.find all emp whose sal is >=3000
db.emp.find({ sal: { $gte: 3000 } });

//4.find all emp whose sal is <=1500
db.emp.find({ sal: { $lte: 1500 } });

//5.find all emp whose job is equal to "Manager"
db.emp.find({ job: { $eq: 'MANAGER' } });

// 6.find all emp whose job is not equal to "SALESMAN"
db.emp.find({ job: { $ne: 'SALESMAN' } });

//7.find all emp whose work in depts 10,20 or 30
db.emp.find({ deptno: { $in: [10, 20, 30] } });

//8.find all emp whose work not in depts 10,20 or 30
db.emp.find({ deptno: { $nin: [10, 20, 30] } });

//9.find all emp whose job is either clerk or analyst
db.emp.find({ job: { $in: ['CLERK', 'ANALYST'] } });

//10. find all emp whose sal >2000 and whose deptno is 20.
db.emp.find({ sal: { $gt: 2000 }, deptno:{ $eq: 20 }});

//find all emp earning more than 2999 but less than 5001
db.emp.find({ sal: { $gt: 2999, $lt: 5001 } });

// ? Logical Operators:
// $and
// $or
//$nor
//$not

// 1.find all the emp whose sal>2000 and whose dept is 20.
db.emp.find({ $and: [{ sal: { $gt: 2000 } }, { deptno: 20 }] });

//2.find all the emp whose sal>2000 or whose dept is 20.
db.emp.find({ $or: [{ sal: { $gt: 2000 } }, { deptno: 20 }] });





//assignment
//1.Find employees whose salary is greater than 2000 and whose department is either 10 or 20.
db.emp.find({ $and: [{ sal: { $gt: 2000 } }, { deptno: { $in: [10, 20] } }] });
db.emp.find({ sal: { $gt: 2000 }, deptno: { $in: [10, 20] } });

// 2.Find employees whose salary is less than 2000 and whose job is either "CLERK" or "SALESMAN".
db.emp.find({ sal: { $lt: 2000 }, job: { $in: ['CLERK', 'SALESMAN'] } });
db.emp.find({ $and: [{ sal: { $lt: 2000 } }, { job: { $in: ['CLERK', 'SALESMAN'] } }] });

//3.Find employees who are in department 20 and whose salary is not equal to 3000.
db.emp.find({ deptno: 20, sal: { $ne: 3000 } });
db.emp.find({ $and: [{ deptno: 20 }, { sal: { $ne: 3000 } }] });

//4.Find employees whose salary is greater than or equal to 2000 and less than or equal to 3000.
db.emp.find({ sal: { $gte: 2000 }, sal: { $lte: 3000 } });
db.emp.find({ $and: [{ sal: { $gte: 2000 } }, { sal: { $lte: 3000 } }] });

//5.Find employees whose department is either 10, 20, or 30, but whose job is not "MANAGER".
db.emp.find({ deptno: { $in: [10, 20, 30] }, job: { $ne: 'MANAGER' } });

// 6.Find employees whose salary is greater than 1500 OR whose department is 10.
db.emp.find({ $or: [{ sal: { $gt: 1500 } }, { deptno: 10 }] });

//7.Find employees whose salary is not between 1000 and 3000.
db.emp.find({ $or: [{ sal: { $lt: 1000 } }, { sal: { $gt: 3000 } }] });

//8.Find employees who are not in departments 10 or 20 and whose salary is greater than 1000.
db.emp.find({ $and: [{ deptno: { $nin: [10, 20] } }, { sal: { $gt: 1000 } }] });
db.emp.find({ deptno: { $nin: [10, 20] }, sal: { $gt: 1000 } });

//9.Find employees whose salary is greater than 2000 and whose job is either "MANAGER" or "ANALYST".
db.emp.find({ sal: { $gt: 2000 }, job: { $in: ['MANAGER', 'ANALYST'] } });

//10.Find employees who work in department 20 or have a salary greater than 3000, but exclude "CLERK" employees.
db.emp.find({ $or: [{ deptno: 20 }, { sal: { $gt: 3000 } }], job: { $ne: 'CLERK' } });

//11.Find employees whose salary is between 1250 and 3000 and whose department is not 10
db.emp.find({ sal: { $gte: 1250, $lte: 3000 }, deptno: { $ne: 10 } });

//12.Find employees who are either "SALESMAN" in department 30 or "ANALYST" in department 20.
db.emp.find({$or:[{ job: "SALESMAN", deptno: 30 },{ job: "ANALYST", deptno: 20 }]});

//13.find emp whose sal is not less than 1500 and not greater than 3000
db.emp.find({ sal: { $gte: 1500, $lte: 3000 } });


//projection operator:
//find({condition},{projection})

//display emp name and job belongs dept 30
db.emp.find({ deptno: 30 }, { ename: 1, job: 1, _id: 0 });

// all emp names and salaries
db.emp.find({}, { ename: 1, _id: 0, sal: 1 });


// //Find employees who satisfy either of these conditions:
// - Work in department 10, earn more than 2500, and their job is not MANAGER.
// - Work in department 20 or 30, earn between 1500 and 3500 (inclusive), and their job is not CLERK or SALESMAN.
// Display only ename, job, sal, and deptno. Hide _id.

db.emp.find({ $or: [{ deptno: 10, sal: { $gt: 2500 }, job: 'MANAGER' }, { deptno: { $in: [20, 30] }, sal: { $gte: 1500, $lte: 3500 }, job: { $nin: ['CLERK', 'SALESMAN'] } }] });

//employees hired in 1982
db.emp.find({ hiredate: { $gte: new Date("1982-01-01"), $lte: new Date("1982-12-31") } });

// ? Element Operators:
// $type:
//display emp details whose sal is number datatype
db.emp.find({ sal: { $type: 'int' } }, { ename: 1, sal: 1, _id: 0 });

//$exists:
//display emp details who are having manager
db.emp.find({ mgr: { $exists: 1 } }, { ename: 1, _id: 0, mgr: 1 });
db.emp.find({ mgr: { $exists: true } }, { ename: 1, _id: 0, mgr: 1 });//alsoexist:true

db.emp.insertMany([
    { name: 'abc', age: 23 }, { name: 'def', age: 25 }
]);

// ? Evaluation Operators:
// $expr: 
//display emp details who are earning more comm than actual sal
db.emp.find({ $expr: { $gt: ["$comm", "$sal"] } }, { comm: 1, sal: 1, ename: 1, _id: 0 });

//comm<sal
db.emp.find({ $expr: { $lt: ["$comm", "$sal"] } }, { comm: 1, sal: 1, ename: 1, _id: 0 });

//display emp details whose empno is more than their manager number
db.emp.find({ $expr: { $gt: ["$empno", "$mgr"] } }, { sal: 1, ename: 1, _id: 0, mgr: 1, empno: 1 });

//regex: for pattern matching
//display ename,sal whose ename contains 's'
db.emp.find({ ename: { $regex: /s/ } }, { ename: 1, _id: 0, sal: 1 });
db.emp.find({ ename: { $regex: /.*s.*/ } }, { ename: 1, _id: 0, sal: 1 });

//display ename ,sal whose name start with 's'
db.emp.find({ ename: { $regex: /^s.*/ } }, { ename: 1, _id: 0, sal: 1 })

//display ename ,sal whose name end with 's'
db.emp.find({ ename: { $regex: /.*s$/ } }, { ename: 1, _id: 0, sal: 1 });

//display ename ,sal whose name contains exactly 5 characters.
db.emp.find({ ename: { $regex: /^.....$/ } }, { ename: 1, _id: 0, sal: 1 });

//display ename ,sal whose name contains exactly 25 characters.
db.emp.find({ ename: { $regex: /^.{25}$/ } }, { ename: 1, _id: 0, sal: 1 });

//display ename ,sal whose name contains two l's .
db.emp.find({ ename: { $regex: /.*l.*l.*/ } }, { ename: 1, _id: 0, sal: 1 });

//display ename,sal whose name contains two consecutive l's.
db.emp.find({ ename: { $regex: /.*l(2).*/ } }, { ename: 1, _id: 0, sal: 1 });
db.emp.find({ ename: { $regex: /.*ll.*/ } }, { ename: 1, _id: 0, sal: 1 });

// ? update Operators:
//updateOne() updates one doc at a time
//updateMany() updates multiple doc at a time

//syntax: db.cn.updateOne({condition},{updation})

// ? 1. $inc:
db.emp.updateOne({ ename: 'smith' }, { $inc: { sal: 1000 } });
db.emp.updateOne({ ename: 'smith' }, { $inc: { sal: -1000 } });

// ? 2.$max:
db.emp.updateOne({ ename: 'smith' }, { $max: { sal: 2000 } });

// ?3.$min:
db.emp.updateOne({ ename: "smith" }, { $min: { sal: 800 } });

// ?4. $mul:
db.emp.updateOne({ ename: "smith" }, { $mul: { sal: 2 } });
db.emp.updateOne({ ename: "smith" }, { $mul: { sal: 0.5 } });

// ?5. $set:
db.emp.updateOne({ ename: "smith" }, { $set: { sal: 1000 } });
db.emp.updateOne({ ename: "smith" }, { $set: { ename: "saurabh" } });
db.emp.updateOne({ ename: "smith" }, { $set: { job: "manager", sal: 1000} });




// ?6. $rename:
db.emp.updateOne({ ename: 'smith' }, { $rename: { ename: "emp_name", sal: "salary", mgr: "manager" } });
db.emp.updateOne({ emp_name: "smith" }, { $rename: { emp_name: "ename", salary: "sal", manager: "mgr" } });

// ?7. $unset:
db.emp.updateOne({ age: 23 }, { $unset: { name: "" } });
db.emp.updateOne({ age: 21 }, { $unset: { age: "" } });

//? cursor: 
db.students.find()

//count():
db.students.find({}).count();
db.students.find({ age: 20 }).count();

//sort(key:1/-1)
db.students.find({ age: 20 }, { _id: 0, name: 1 }).sort({ name: 1 });
db.students.find({ age: 20 }, { _id: 0, name: 1 }).sort({ name: -1 });

//skip(number)
db.students.find({ age: 20 }, { _id: 0, name: 1 }).skip(3);
db.students.find({ age: 20 }, { _id: 0, name: 1 }).sort({ _id: -1 }).skip(3);

//limit(number)
db.students.find({ age: 20 },{ _id: 0, name: 1 }).limit(3);




//?Aggregate: 
db.cn.aggregate([{}, {}, {}])
db.aggregate([])

// display emp details of allen
db.emp.find({ ename: 'allen' });
db.emp.aggregate([
    { $match: { ename: 'allen' } }
]);

//display emp details working as clerk,salesman
db.emp.find({ job: { $in: ['clerk', 'salesman'] } });
db.emp.aggregate([
    {
        $match: { job: { $in: ['clerk', 'salesman'] } }
    }
]);

db.emp.aggregate([
    {
        $match:{job:{$in:['clerk','salesman']}}

    },
    {
        $project: {
            _id: 0,
            ename: 1,
            job:1
        }
    
    }
]);

//1.find emp whose sal>2000 and whose dept is either 10 or 20.
db.emp.aggregate([
    {
        $match: { sal: { $gt: 2000 }, deptno: { $in: [10, 20] } }
    },
    {
        $project: {
            _id: 0, ename: 1, job: 1, deptno: 1, sal:1
        }
    }
]);

//2.find emp whose sal<2000 and whose job is either clerk or salesman
db.emp.aggregate([
    {
        $match: { sal: { $lt: 2000 }, job: { $in: ['clerk', 'salesman'] } }
    },
    {
        $project: {
            _id: 0, ename: 1, sal: 1, job: 1
        }
    }

]);

//3.find emp who are in dept 20 and whose sal is not equal to 3000
db.emp.aggregate([
    {
        $match: {deptno:20,sal:{$ne:3000}}
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            deptno: 1,
            sal:1
        }
    }
])

//4.find emp whose sal is gte 2000 and lte 3000
db.emp.aggregate([
    {
        $match: { sal: { $gte: 2000, $lte: 3000 } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1
        }
    }
]);

//5.find emp whose deptno is either 10,20,or 30 but whose job is not manager
db.emp.aggregate([
    {
        $match: { deptno: { $in: [10, 20, 30] }, job: { $ne: 'manager' } }
    },
    {
        $project: {
            _id: 0,
             ename: 1,
             deptno: 1,
            job: 1
        }
    }
]);

//6.find emp whose sal>1500 or whose dept is 10
db.emp.aggregate([
    {
        $match: { $or: [{ sal: { $gt: 1500 } }, { deptno: 10 }] }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1,
            deptno: 1
        }
    }
]);

//7.Find employees whose salary is not between 1000 and 3000.
db.emp.aggregate([
    {
        $match: { $or: [{ sal: { $lt: 1000 } }, { sal: { $gt: 3000 } }] }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1
        }
    }
]);

//8.Find employees who are not in departments 10 or 20 and whose salary is greater than 1000.
db.emp.aggregate([
    {
        $match: { deptno: { $nin: [10, 20] }, sal: { $gt: 1000 } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            deptno: 1,
            sal: 1
        }
    }
]);

//9.Find employees whose salary is greater than 2000 and whose job is either "MANAGER" or "ANALYST".
db.emp.aggregate([
    {
        $match: { sal: { $gt: 2000 }, job: { $in: ['manager', 'analyst'] } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1,
            job: 1
        }
    }
]);

//10.Find employees who work in department 20 or have a salary greater than 3000, but exclude "CLERK" employees.
db.emp.aggregate([
    {
        $match: { $or: [{ deptno: 20 }, { sal: { $gt: 3000 } }], job: { $ne: 'clerk' } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            deptno: 1,
            sal: 1,
            job: 1
        }
    }
]);

//11.Find employees whose salary is between 1250 and 3000 and whose department is not 10
db.emp.aggregate([
    {
        $match: { sal: { $gte: 1250, $lte: 3000 }, deptno: { $ne: 10 } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1,
            deptno: 1
        }
    }
]);

//12.Find employees who are either "SALESMAN" in department 30 or "ANALYST" in department 20.
db.emp.aggregate([
    {
        $match: { $or: [{ job: 'salesman', deptno: 30 }, { job: 'analyst', deptno: 20 }] }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            deptno: 1,
            job: 1
        }
    }
]);

//13.find emp whose sal is not less than 1500 and not greatert than 3000
db.emp.aggregate([
    {
        $match: { sal: { $gte: 1500, $lte: 3000 } }
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1
        }
    }
]);

//? multi row function:
// display max sal among all emp
db.emp.aggregate([
    {
        $group: {
            _id: null,
            maxSal: { $max: "$sal" }
        }
    }
]);

//display min sal 
db.emp.aggregate([
    {
        $group: {
            _id: null,
            minSal: { $min: "$sal" }
        }
    }
]);

//display sum of sal of all emp
db.emp.aggregate([
    {
        $group: {
            _id: null,
            sum: { $sum: "$sal" }
        }
    }
]);

//display avg of sal 
db.emp.aggregate([
    {
        $group: {
            _id: null,
            average: { $avg: "$sal" }
        }
    }
]);

//display count of all docs
db.emp.aggregate([
    {
        $group: {
            _id: null,
            count1: { $sum: 1 }
        }
    }
]);

db.emp.aggregate([
    {
        $group: {
            _id: null,
            count1: { $count:{} }
        }
    }
]);

//display max and min sal 
db.emp.aggregate([
    {
        $group: {
            _id: null,
            maxSal: { $max: "$sal" },
            minSal: { $min: "$sal" }
        }
    }
]);

//display max sal of each dept
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            maxSal: { $max: "$sal" }
        }
    },
    {
        $project: {
            maxSal: 1,
            _id: 0,
            deptno: "$_id"
        }
    }
]);

//display no of emp in each job
db.emp.aggregate([
    {
        $group: {
            _id: "$job",
            count: { $sum: 1 }
        }
    }
]);

//display avg sal of each deptno except dept 10
db.emp.aggregate([
    {
        $match: {
            deptno: { $ne: 10 }
        }
    },
    {
        $group: {
            _id: "$deptno",
            average:{$avg:"$sal"}
        }
    }
])

//display the total sal paid to emp who are working as manager
db.emp.aggregate([
    {
        $match: {
            job: "manager"
        }
    },
    {
        $group: {
            _id: "$job",
            total: { $sum: "$sal" }
        }
    },
    {
        $project: {
            _id: 0,
            total: 1,
            job: "$_id"
        }
    }
]);
//? Having:
//find depts whose total sal is greater than 10000.
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            totalSal: { $sum: "$sal" }
        }
    },
    {
        $match: {
            totalSal: { $gt: 10000 }
        }
    },
    {
        $project: {
            _id: 0,
            totalSal: 1,
            deptno: "$_id"
        }
    }
]);

//find dept that have atleast 3 emps
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            count: { $sum: 1 },
        }
    },
    {
        $match: { count: { $gte: 3 } },
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            count:1
        }
    }
]);

//find job roles whose max sal exceeds 2500
db.emp.aggregate([
    {
        $group: {
            _id: "$job",
            maxSal: { $max: "$sal" }
        }
    },
    {
        $match: {
            maxSal: { $gt: 2500 }
        }
    },
    {
        $project: {
            _id: 0,
            job: "$_id",
            maxSal: 1
        }
    }
]);

//Find depts whose min emp sal is greater than 1000
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            minSal: { $min: "$sal" }
        }
    },
    {
        $match: {
            minSal: { $gt: 1000 }
        }
    },
    {
        $project: {
            _id: 0,
            minSal: 1,
            deptno: "$_id"
        }
    }
]);

// find job roles whose avg sal is greater than 2000
db.emp.aggregate([
    {
        $group: {
            _id: "$job",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $match: { avgSal: { $gt: 2000 } }
    },
    {
        $project: {
            _id: 0,
            job: "$_id",
            avgSal: 1,
        }
    }
]);

//display depts whose avg employee sal exceeds 2000
db.emp.aggregate([
    {
        $group: {
            _id: "$deptno",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $match: {
            avgSal: { $gt: 2000 }
        }
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            avgSal: 1
        }
    }
]);

//find dept whose total sal exceeds 5000,considering only ems earning more than 1000
db.emp.aggregate([
    {
        $match: { sal: { $gt: 1000 } }
    },
    {
        $group: {
            _id: "$deptno",
            totalSal: { $sum: "$sal" }
        }
    },
    {
        $match: {
            totalSal: { $gt: 5000 }
        }
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            totalSal: 1
        }
    }
]);

//find job roles whose avg sal exceeds 2000,considering only emps hired after january 1,1981.
db.emp.aggregate([
    {
        $match: { hiredate: { $gt: new Date("1981-01-01") } }
    },
    {
        $group: {
            _id: "$job",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $match: {
            avgSal: { $gt: 2000 }
        }
    },
    {
        $project: {
            _id: 0,
            job: "$_id",
            avgSal: 1
        }
    }
]);

//find dept with more than 2 emp, considering only emp whose job is not clerk
db.emp.aggregate([
    {
        $match: { job: { $ne: 'clerk' } }
    },
    {
        $group: {
            _id: "$deptno",
            count: { $sum: 1 }
        }
    },
    {
        $match: {
            count: { $gt: 2 }
        }
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            count: 1,
        }
    }
]);

//find job roles whose total sal exceeds 4000, considering only emps in dept 10 and 20
db.emp.aggregate([
    {
        $match: {
            deptno: { $in: [10, 20] }
        }
    },
    {
        $group: {
            _id: "$job",
            totalSal: { $sum: "$sal" }
        }
    },
    {
        $match: {
            totalSal:{$gt:4000}
        }
    },
    {
        $project: {
            _id: 0,
            job: "$_id",
            totalSal: 1
        }
    }
]);

//find depts whose avg sal exceeds 2500, considering only emps earning more than 1000
db.emp.aggregate([
    {
        $match: {
            sal: { $gt: 1000 }
        }
    },
    {
        $group: {
            _id: "$deptno",
            avgSal: { $avg: "$sal" }
        }
    },
    {
        $match: {
            avgSal: { $gt: 2500 }
        }
    },
    {
        $project: {
            _id: 0,
            deptno: "$_id",
            avgSal: 1
        }
    }
]);

//?sort,skip and limit

db.emp.aggregate([
    {
        $sort: { ename: 1 }
    },
    {
        $project: {
            _id: 0,
            ename: 1
        }
    }
]);

db.emp.aggregate([
    {
        $sort: { sal: -1 }
    },
    {
        $skip: 1
    },
    {
        $project: {
            _id: 0,
            ename: 1,
            sal: 1
        }
    }
]);

db.emp.aggregate([
    {
        $sort: { sal: -1 }
    },
    {
        $skip: 1
    },
    {
        $limit: 2
    },
    {
        $project: {
            _id: 1,
            ename: 1,
            sal: 1
        }
    }
]);

//display highest salaried emp details

db.emp.aggregate([
    {
        $sort: { sal: -1 }
    },
    {
        $limit: 1
    }
]);

//display 2nd highest sal
db.emp.aggregate([
    {
        $sort: { sal: -1 }
    },
    {
        $skip:1
    },
    {
        $limit: 1
    }
]);

//display lowest sal
db.emp.aggregate([
    {
        $sort: { sal: 1 }
    },
    {
        $limit: 1
    }
]);

//display 2nd lowest sal 
db.emp.aggregate([
    {
        $sort: { sal: 1 }
    },
    {
        $skip: 1
    },
    {
        $limit: 1
    },
    {
        $project: {
            sal:1
        }
    }
]);
db.emp.aggregate([
    {
        $group: {
            _id: "$sal"
        }
    },
    {
        $sort: {
            _id: 1
        }
    },
    {
        $skip: 1
    },
    {
        $limit: 1
    },
    {
        $project: {
            _id: 0,
            sal: "$_id"
        }
    }
]);

// ? $lookup:
//merging multiple collections to retrieve data


//display emp details along with dept details
db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details"
        }
    }
]);

db.dept.aggregate([
    {
        $lookup: {
            from: "emp",
            localField: "deptno",
            foreignField: "deptno",
            as: "emp_details"
        }
    }
]);

//display emp name along with dept name
db.emp.aggregate([
    {
        $lookup: {
            from: "dept",
            localField: "deptno",
            foreignField: "deptno",
            as: "dept_details",
        },
    },
    {
        $project: {
            ename: 1,
            "$dept_details.dname": 1,
        },
    },
]);

//display dname of all the salesman
db.emp.aggregate([
    {
        $match: {job: "salesman" }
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
            job: 1,
            
        }
    }
]);

//display ename who are working in dallas
db.dept.aggregate([
    {
        $match: { loc: "dallas" }
    },
    {
        $lookup: {
            from: "dept",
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
            ename: "$emp_details.ename",
            loc: 1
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
        $unwind: "$dept_details",
    },
    {
        $match: { "dept_details.loc": 'dallas' }
    },
    {
        $project: {
            ename: 1,
            job: 1,
            loc: "$dept_details.loc"
        }
    }
]);