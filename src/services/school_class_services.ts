import { CheckSchoolAdmin } from "../AdminChecler";
import { prisma } from "../lib/prisma";

export const SchoolClassServices = {

async GetAllClasses(){

},

async CreateClasses(data: any) {

    const { school_admin_id, name, description } = data;

    // Verify administrator and retrieve school ID
    const schoolId = await CheckSchoolAdmin(school_admin_id);

    // Check if class already exists in this school
    const existingClass = await prisma.schoolClass.findUnique({
        where: {
            schoolId_name: {
                schoolId,
                name
            }
        }
    });

    if (existingClass) {
        throw new Error("This class already exists in your school.");
    }

    // Create class
    return prisma.schoolClass.create({
        data: {
            name,
            description,
            schoolId
        }
    });
},

async UpdateClasses(){

}


}