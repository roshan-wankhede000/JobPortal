import jobModel from "../model/jobmodel.js";

const postJob = async (req, res) => {

    try {

        const { title, company, location, salary, description } = req.body;

        const job = new jobModel({
            title,
            company,
            location,
            salary,
            description
        });

        await job.save();

        return res.status(201).json({
            success: true,
            message: "Job posted successfully",
            job
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Failed to post job"
        });

    }

};

const getJob = async(req,res)=>{
    try {
        let jobs = await jobModel.find()
        return res.status(201).json({jobs:jobs, message:"all jobs data"})     
    } catch (error) {
        return res.status(500).json({error:error})  
    }
}

export { postJob, getJob};