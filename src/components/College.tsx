
interface Student {
    name: string
}

interface CollegeProps {
    college: {
        collegeName: string
        city: string
        website: string
        students: Student[]
    }
}

const College:React.FC<CollegeProps> = ({ college }) => {
    return (
        <div className="col-12 col-md-6 col-xl-4 border p-2">
            <h2 className="m-3">{college.collegeName}</h2>
            <h4>{college.city}</h4>
            <h4>{college.website}</h4>
            {college.students.map((student) => (
                <h5>{student.name}</h5>
            ))}
        </div>
    )
}

export default College