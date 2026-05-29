const Group = require("../models/groupModel");

const createGroup = async (req, res) => {
    const { name, admin, users } = req.body;
    console.log(req.body);
    
    // const groupExist = await Group.findOne({ name });
    // if (groupExist) {
    //     res.status(400).json({ message: "Group Already Exists" });
    //     return;
    // }

    try {
        const group = await Group.create({
            name,
            admin,
            users
        });

        if (group) {
            res.status(201).json({
                _id: group._id,
                name: group.name,
                admin: group.admin,
                users: group.users
            });
        } else {
            res.status(400).json({ message: "Failed to create group" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const getAllGroups =async(req,res)=>{
    const loginid = req.params.loginid;
    const groups = await Group.find({
        users: loginid
    });
  res.status(200).json(groups);
}


module.exports = {
    createGroup,
    getAllGroups
};
