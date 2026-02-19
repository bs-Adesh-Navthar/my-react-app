import College from "../components/College";

const NestedLoop = () => {
    const collegeData = [
        {
            collegeName: "ABC College",
            website: "www.abccollege.edu",
            city: "New York",
            students: [
                { name: "John", age: 20, email: "john@g.com" },
                { name: "Jane", age: 22, email: "jane@g.com" },
            ],
        },
        {
            collegeName: "XYZ University",
            website: "www.xyzuniversity.edu",
            city: "Los Angeles",
            students: [
                { name: "Maria", age: 21, email: "alice@g.com" },
                { name: "Reena", age: 23, email: "bob@g.com" },
            ],
        },
        {
            collegeName: "LMN University",
            website: "www.lmnuniversity.edu",
            city: "Burma",
            students: [
                { name: "Albert", age: 21, email: "alice@g.com" },
                { name: "Joseph", age: 23, email: "bob@g.com" },
            ],
        },
        {
            collegeName: "MNO University",
            website: "www.mnouniversity.edu",
            city: "Turkey",
            students: [
                { name: "Alice", age: 21, email: "alice@g.com" },
                { name: "Bob", age: 23, email: "bob@g.com" },
            ],
        },
        {
            collegeName: "DEF University",
            website: "www.defuniversity.edu",
            city: "Sweden",
            students: [
                { name: "Smith", age: 21, email: "alice@g.com" },
                { name: "Nora", age: 23, email: "bob@g.com" },
            ],
        },
        {
            collegeName: "STU University",
            website: "www.stuuniversity.edu",
            city: "Quatar",
            students: [
                { name: "Peter", age: 21, email: "alice@g.com" },
                { name: "Sam", age: 23, email: "bob@g.com" },
            ],
        },
    ];

    return (
        <div>
            <h1 className="m-5">Colleges and Students</h1>
            <div className="container d-flex flex-wrap justify-content-evenly">
                {collegeData.map((college) => (
                    <College college={college} />
                ))}
            </div>
        </div>
    );
};

export default NestedLoop;