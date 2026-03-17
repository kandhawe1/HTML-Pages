document.addEventListener('DOMContentLoaded', () => {
    const jobList = [
        {
            title: 'Software Engineer',
            location: 'New York, NY',
            description: 'Responsible for developing and maintaining web applications. Required skills include JavaScript, React, and Node.js.',
            requirements: 'BSc in Computer Science or equivalent, 3+ years of experience in software development.'
        },
        {
            title: 'Product Manager',
            location: 'San Francisco, CA',
            description: 'Oversee product development from ideation to launch. Collaborate with cross-functional teams to ensure successful product delivery.',
            requirements: 'MBA or equivalent, 5+ years of experience in product management.'
        },
        {
            title: 'UX Designer',
            location: 'Remote',
            description: 'Design intuitive and engaging user interfaces for our web and mobile applications.',
            requirements: 'Bachelor’s degree in Design or related field, 2+ years of experience in UX design.'
        },
        {
            title: 'Data Analyst',
            location: 'Austin, TX',
            description: 'Analyze data to provide insights and support decision making across various departments.',
            requirements: 'Bachelor’s degree in Statistics, Mathematics, or related field, 2+ years of experience in data analysis.'
        }
    ];

    const positionsList = document.getElementById('positions');
    const detailsDiv = document.getElementById('details');

    function showDetails(index) {
        const job = jobList[index];
        detailsDiv.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Location:</strong> ${job.location}</p>
            <p>${job.description}</p>
            <p><strong>Requirements:</strong> ${job.requirements}</p>
        `;
    }

    jobList.forEach((job, index) => {
        const li = document.createElement('li');
        li.textContent = job.title;
        li.addEventListener('click', () => showDetails(index));
        positionsList.appendChild(li);
    });
});
