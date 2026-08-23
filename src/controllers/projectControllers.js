const getProjects = (req, res) => {
    const projects = [
        {
            id: 1,
            title: "Project 1",
            description: "My New project",
            techStack: "Laravel"
        },
        {
            id: 2,
            title: "Project 2",
            description: "My Last project",
            techStack: "NextJs"
        }
    ];

    res.status(200).json({
        success: true,
        data: projects
    });
};

module.exports = { getProjects };