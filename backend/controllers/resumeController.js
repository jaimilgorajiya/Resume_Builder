import Resume from '../models/resumeModel.js'
import fs from 'fs'
import path from 'path';


export const createResume = async (req,res) => {
    try {
        const { title } = req.body;

        // Default template
        const defaultResumeData = {
            profileInfo: {
                profilePreviewUrl: '',
                fullName: '',
                designation: '',
                summary: '',
            },
            contactInfo: {
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                github: '',
                website: '',
            },
            workExperience: [
                {
                    company: '',
                    role: '',
                    startDate: '',
                    endDate: '',
                    description: '',
                },
            ],
            education: [
                {
                    degree: '',
                    institution: '',
                    startDate: '',
                    endDate: '',
                },
            ],
            skills: [
                {
                    name: '',
                    progress: 0,
                },
            ],
            projects: [
                {
                    title: '',
                    description: '',
                    github: '',
                    liveDemo: '',
                },
            ],
            certification: [
                {
                    title: '',
                    issuer: '',
                    year: '',
                },
            ],
            languages: [
                {
                    name: '',
                    progress: 0,
                },
            ],
            interests: [''],
        };

        const newResume = await Resume.create({
            userId : req.user._id,
            title,
            ...defaultResumeData,
            ...req.body
        })
        res.status(201).json(newResume)


    } 
    catch (error) {
        res.status(500).json({message: 'Failed to create Resume', error: error.message})    
    }
}


//Get Function 
export const getResume = async (req , res) => {
    try {
        // ✅ Using lean() for faster queries (returns plain JS objects)
        const resumes = await Resume.find({userId: req.user._id})
            .sort({ updatedAt: -1 })
            .lean();
        res.json(resumes)
    } 
    catch (error) {
        res.status(500).json({message: 'Failed to get Resume', error: error.message})    
    }
}

//Get Resume By Id
export const getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findOne({_id: req.params.id , userId: req.user._id})  

        if(!resume){
            return res.status(404).json({message: "Resume not found"})
        }
        res.json(resume)

    } 
    catch (error) {
        res.status(500).json({message: 'Failed to get Resume', error: error.message})    
    }
}

//Update Resume
export const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({_id: req.params.id , userId: req.user._id})

        if(!resume){
            return res.status(404).json({message: 'Resume Not Found or Not Authorized'})
        }

        //Merge Updated Resume
        Object.assign(resume , req.body)

        const savedResume = await resume.save();
        res.json(savedResume)

    } catch (error) {
        res.status(500).json({message: 'Failed to Get Updated Resume', error: error.message})    
        
    }
}

//Delete Resume
export const deleteResume = async (req , res) => {
    try {
        const resume = await Resume.findOne({_id: req.params.id , userId: req.user._id})
        
         if(!resume){
            return res.status(404).json({message: 'Resume Not Found or Not Authorized'})
        }

        // Create an Uploads folder and store the resumes there
        const uploadsFolder = path.join(process.cwd() , 'uploads')

        // Delete Thumbnail Function
        if(resume.thumbnailLink){
            const oldThumbnail = path.join(uploadsFolder , path.basename(resume.thumbnailLink))
            if(fs.existsSync(oldThumbnail)){
                fs.unlinkSync(oldThumbnail)
            }
        }

        if(resume.profileInfo.profilePreviewUrl){
            const oldProfile = path.join(
                uploadsFolder,
                path.basename(resume.profileInfo.profilePreviewUrl)
            )
             if(fs.existsSync(oldProfile)){
                fs.unlinkSync(oldProfile)
            }
        }

        // Delete Resume Doc
        const deleted = await Resume.findOneAndDelete({
            _id: req.params.id , userId: req.user._id
        })
        if(!deleted){
            return res.status(404).json({message : 'Resume Not Found or Not Authorized'})
        }
        res.json({message : 'Resume Deleted Successfully'})
            
    } catch (error) {
        res.status(500).json({message: 'Failed to Get Updated Resume', error: error.message})    
    }
}