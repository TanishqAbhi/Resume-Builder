// GET INPUT ELEMENTS

const nameInput =
    document.getElementById("nameInput");

const jobInput =
    document.getElementById("jobInput");

const emailInput =
    document.getElementById("emailInput");

const phoneInput =
    document.getElementById("phoneInput");

const locationInput =
    document.getElementById("locationInput");

const linkedinInput =
    document.getElementById("linkedinInput");

const githubInput =
    document.getElementById("githubInput");

const portfolioInput =
    document.getElementById("portfolioInput");

// GET PREVIEW ELEMENTS

const previewName =
    document.getElementById("previewName");

const previewJob =
    document.getElementById("previewJob");

const previewEmail =
    document.getElementById("previewEmail");

const previewPhone =
    document.getElementById("previewPhone");

const previewLocation =
    document.getElementById("previewLocation");

const previewLinkedin =
    document.getElementById("previewLinkedin");

const previewGithub =
    document.getElementById("previewGithub");

const previewPortfolio =
    document.getElementById("previewPortfolio");

// NAME

nameInput.addEventListener("input", function () {

    previewName.textContent =
        nameInput.value;

});

// PROFESSIONAL TITLE

jobInput.addEventListener("input", function () {

    previewJob.textContent =
        jobInput.value;

});

// EMAIL

emailInput.addEventListener("input", function () {

    previewEmail.textContent =
        emailInput.value;

});

// PHONE

phoneInput.addEventListener("input", function () {

    previewPhone.textContent =
        phoneInput.value;

});

// LOCATION

locationInput.addEventListener("input", function () {

    previewLocation.textContent =
        locationInput.value;

});

// LINKEDIN

linkedinInput.addEventListener("input", function () {

    previewLinkedin.href =
        linkedinInput.value;
        

});

// GITHUB

githubInput.addEventListener("input", function () {

    previewGithub.href =
        githubInput.value;

});

// PORTFOLIO

portfolioInput.addEventListener("input", function () {

    previewPortfolio.href =
        portfolioInput.value;

});

// PROFESSIONAL SUMMARY

const summaryInput =
    document.getElementById("summaryInput");

const previewSummary =
    document.getElementById("previewSummary");


summaryInput.addEventListener("input", function () {

    previewSummary.textContent =
        summaryInput.value;

});


// EDUCATION


const educationForms =
    document.getElementById("educationForms");

const addEducationBtn =
    document.getElementById("addEducationBtn");

const previewEducation =
    document.getElementById("previewEducation");


// UPDATE EDUCATION PREVIEW


function updateEducationPreview() {

    const forms =
        document.querySelectorAll(".education-form");


    previewEducation.innerHTML = "";


    forms.forEach(function (form) {

        const degree =
            form.querySelector(".degreeInput").value
            || "Your Degree";


        const university =
            form.querySelector(".universityInput").value
            || "Your University";


        const startYear =
            form.querySelector(".startYearInput").value
            || "2022";


        const endYear =
            form.querySelector(".endYearInput").value
            || "2026";


        previewEducation.innerHTML += `

            <div class="resume-item">

                <div class="item-header">

                    <strong>
                        ${degree}
                    </strong>

                    <span>
                        ${startYear} - ${endYear}
                    </span>

                </div>

                <p>
                    ${university}
                </p>

            </div>

        `;

    });

}



// INPUT LISTENERS


function addInputListeners(form) {

    const inputs =
        form.querySelectorAll("input");


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            updateEducationPreview
        );

    });


    const removeButton =
        form.querySelector(".remove-btn");


    if (removeButton) {

        removeButton.addEventListener(
            "click",
            function () {

                form.remove();

                updateEducationPreview();

            }
        );

    }

}



// ADD EDUCATION


addEducationBtn.addEventListener(
    "click",
    function () {

        const newEducation =
            document.createElement("div");


        newEducation.classList.add(
            "education-form"
        );


        newEducation.innerHTML = `

            <hr class="education-divider">

            <div class="form-group">

                <label>
                    Degree *
                </label>

                <input
                    type="text"
                    class="degreeInput"
                    placeholder="B.Tech in Computer Science"
                >

            </div>


            <div class="form-group education-field">

                <label>
                    University / College *
                </label>

                <input
                    type="text"
                    class="universityInput"
                    placeholder="JNTU University"
                >

            </div>


            <div class="education-years">

                <div class="form-group">

                    <label>
                        Start Year
                    </label>

                    <input
                        type="text"
                        class="startYearInput"
                        placeholder="2022"
                    >

                </div>


                <div class="form-group">

                    <label>
                        End Year
                    </label>

                    <input
                        type="text"
                        class="endYearInput"
                        placeholder="2026"
                    >

                </div>

            </div>


            <button
                type="button"
                class="remove-btn">

                Remove Education

            </button>

        `;


        educationForms.appendChild(
            newEducation
        );


        addInputListeners(
            newEducation
        );

    }
);



// FIRST EDUCATION


const firstEducationForm =
    document.querySelector(".education-form");


addInputListeners(
    firstEducationForm
);


updateEducationPreview();



// WORK EXPERIENCE

const experienceForms =
    document.getElementById("experienceForms");

const addExperienceBtn =
    document.getElementById("addExperienceBtn");

const previewExperience =
    document.getElementById("previewExperience");


// UPDATE EXPERIENCE PREVIEW


function updateExperiencePreview() {

    const forms =
        document.querySelectorAll(".experience-form");


    previewExperience.innerHTML = "";


    forms.forEach(function (form) {

        const jobTitle =
            form.querySelector(".jobTitleInput").value
            || "Job Title";


        const company =
            form.querySelector(".companyInput").value
            || "Company Name";


        const startDate =
            form.querySelector(".startDateInput").value
            || "Start Date";


        const endDate =
            form.querySelector(".endDateInput").value
            || "Present";


        const description =
            form.querySelector(".descriptionInput").value
            || "Your responsibilities and achievements.";


        previewExperience.innerHTML += `

            <div class="resume-item">

                <div class="item-header">

                    <strong>
                        ${jobTitle}
                    </strong>

                    <span>
                        ${startDate} - ${endDate}
                    </span>

                </div>

                <p class="company-name">
                    ${company}
                </p>

                <p class="experience-text">
                    ${description}
                </p>

            </div>

        `;

    });

}


// EXPERIENCE LISTENERS

function addExperienceListeners(form) {

    const inputs =
        form.querySelectorAll(
            "input, textarea"
        );


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            updateExperiencePreview
        );

    });


    const removeButton =
        form.querySelector(
            ".remove-experience-btn"
        );


    if (removeButton) {

        removeButton.addEventListener(
            "click",
            function () {

                form.remove();

                updateExperiencePreview();

            }
        );

    }

}


// ADD EXPERIENCE

addExperienceBtn.addEventListener(
    "click",
    function () {

        const newExperience =
            document.createElement("div");


        newExperience.classList.add(
            "experience-form"
        );


        newExperience.innerHTML = `

            <hr class="education-divider">


            <div class="form-group">

                <label>
                    Job Title *
                </label>

                <input
                    type="text"
                    class="jobTitleInput"
                    placeholder="Frontend Developer"
                >

            </div>


            <div class="form-group experience-field">

                <label>
                    Company *
                </label>

                <input
                    type="text"
                    class="companyInput"
                    placeholder="ABC Technologies"
                >

            </div>


            <div class="experience-years">

                <div class="form-group">

                    <label>
                        Start Date
                    </label>

                    <input
                        type="text"
                        class="startDateInput"
                        placeholder="June 2024"
                    >

                </div>


                <div class="form-group">

                    <label>
                        End Date
                    </label>

                    <input
                        type="text"
                        class="endDateInput"
                        placeholder="Present"
                    >

                </div>

            </div>


            <div class="form-group experience-description">

                <label>
                    Description
                </label>

                <textarea
                    class="descriptionInput"
                    rows="5"
                    placeholder="Describe your responsibilities and achievements..."
                ></textarea>

            </div>


            <button
                type="button"
                class="remove-btn remove-experience-btn">

                Remove Experience

            </button>

        `;


        experienceForms.appendChild(
            newExperience
        );


        addExperienceListeners(
            newExperience
        );

    }
);


// FIRST EXPERIENCE

const firstExperienceForm =
    document.querySelector(
        ".experience-form"
    );


addExperienceListeners(
    firstExperienceForm
);


updateExperiencePreview();


// PROJECTS

const projectForms =
    document.getElementById("projectForms");

const addProjectBtn =
    document.getElementById("addProjectBtn");

const previewProjects =
    document.getElementById("previewProjects");


// UPDATE PROJECT PREVIEW

function updateProjectPreview() {

    const forms =
        document.querySelectorAll(".project-form");


    previewProjects.innerHTML = "";


    forms.forEach(function (form) {

        const projectName =
            form.querySelector(
                ".projectNameInput"
            ).value
            || "Project Name";


        const technologies =
            form.querySelector(
                ".technologiesInput"
            ).value
            || "Technologies";


        const projectLink =
            form.querySelector(
                ".projectLinkInput"
            ).value;


        const description =
            form.querySelector(
                ".projectDescriptionInput"
            ).value
            || "Project description.";


        previewProjects.innerHTML += `

            <div class="resume-item project-preview-item">

                <div class="item-header">

                    <strong>
                        ${projectName}
                    </strong>

                </div>


                <p class="project-technologies">
                    ${technologies}
                </p>


                <p class="project-description-preview">
                    ${description}
                </p>


                ${
                    projectLink
                    ?
                    `
                    <a
                        href="${projectLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-link"
                    >
                        View Project
                    </a>
                    `
                    :
                    ""
                }

            </div>

        `;

    });

}


// PROJECT LISTENERS

function addProjectListeners(form) {

    const inputs =
        form.querySelectorAll(
            "input, textarea"
        );


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            updateProjectPreview
        );

    });


    const removeButton =
        form.querySelector(
            ".remove-project-btn"
        );


    if (removeButton) {

        removeButton.addEventListener(
            "click",
            function () {

                form.remove();

                updateProjectPreview();

            }
        );

    }

}


// ADD PROJECT


addProjectBtn.addEventListener(
    "click",
    function () {

        const newProject =
            document.createElement("div");


        newProject.classList.add(
            "project-form"
        );


        newProject.innerHTML = `

            <hr class="education-divider">


            <div class="form-group">

                <label>
                    Project Name *
                </label>

                <input
                    type="text"
                    class="projectNameInput"
                    placeholder="Portfolio Website"
                >

            </div>


            <div class="form-group project-field">

                <label>
                    Technologies
                </label>

                <input
                    type="text"
                    class="technologiesInput"
                    placeholder="HTML, CSS, JavaScript"
                >

            </div>


            <div class="form-group project-field">

                <label>
                    Project Link
                </label>

                <input
                    type="url"
                    class="projectLinkInput"
                    placeholder="https://example.com"
                >

            </div>


            <div class="form-group project-description">

                <label>
                    Description
                </label>

                <textarea
                    class="projectDescriptionInput"
                    rows="5"
                    placeholder="Describe your project..."
                ></textarea>

            </div>


            <button
                type="button"
                class="remove-btn remove-project-btn">

                Remove Project

            </button>

        `;


        projectForms.appendChild(
            newProject
        );


        addProjectListeners(
            newProject
        );

    }
);

// FIRST PROJECT

const firstProjectForm =
    document.querySelector(
        ".project-form"
    );


addProjectListeners(
    firstProjectForm
);


updateProjectPreview();

// SKILLS

const skillInput =
    document.getElementById("skillInput");

const addSkillBtn =
    document.getElementById("addSkillBtn");

const skillTags =
    document.getElementById("skillTags");

const previewSkills =
    document.getElementById("previewSkills");


// SKILLS ARRAY

let skills = [];

// UPDATE RESUME SKILLS

function updateSkillsPreview() {

    previewSkills.innerHTML = "";


    skills.forEach(function (skill) {

        previewSkills.innerHTML += `

            <span class="resume-skill">
                ${skill}
            </span>

        `;

    });

}

// ADD SKILL

function addSkill() {

    const skill =
        skillInput.value.trim();


    if (skill === "") {

        return;

    }


    if (skills.includes(skill)) {

        return;

    }


    skills.push(skill);


    skillInput.value = "";


    renderSkillTags();

    updateSkillsPreview();

}

// RENDER EDITOR SKILLS

function renderSkillTags() {

    skillTags.innerHTML = "";


    skills.forEach(function (skill, index) {

        skillTags.innerHTML += `

            <div class="skill-tag">

                <span>
                    ${skill}
                </span>

                <button
                    type="button"
                    class="remove-skill"
                    data-index="${index}">

                    ×

                </button>

            </div>

        `;

    });


    addRemoveSkillListeners();

}

// REMOVE SKILL LISTENERS

function addRemoveSkillListeners() {

    const removeButtons =
        document.querySelectorAll(
            ".remove-skill"
        );


    removeButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    skills.splice(
                        index,
                        1
                    );


                    renderSkillTags();

                    updateSkillsPreview();

                }
            );

        }
    );

}


// ADD BUTTON

addSkillBtn.addEventListener(
    "click",
    addSkill
);

// ENTER KEY

skillInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addSkill();

        }

    }
);

// CERTIFICATIONS

const certificationForms =
    document.getElementById(
        "certificationForms"
    );


const addCertificationBtn =
    document.getElementById(
        "addCertificationBtn"
    );


const previewCertifications =
    document.getElementById(
        "previewCertifications"
    );

// UPDATE PREVIEW

function updateCertificationPreview() {

    const forms =
        document.querySelectorAll(
            ".certification-form"
        );


    previewCertifications.innerHTML = "";


    forms.forEach(function (form) {

        const name =
            form.querySelector(
                ".certificationNameInput"
            ).value
            || "Certification / Achievement";


        const organization =
            form.querySelector(
                ".organizationInput"
            ).value;


        const year =
            form.querySelector(
                ".certificationYearInput"
            ).value;


        const credentialLink =
            form.querySelector(
                ".credentialLinkInput"
            ).value;


        const description =
            form.querySelector(
                ".certificationDescriptionInput"
            ).value;


        previewCertifications.innerHTML += `

            <div class="resume-item certification-preview-item">

                <strong>
                    ${name}
                </strong>


                ${
                    organization || year
                    ?
                    `
                    <p class="certification-meta">

                        ${organization}

                        ${
                            organization && year
                            ? " • "
                            : ""
                        }

                        ${year}

                    </p>
                    `
                    :
                    ""
                }


                ${
                    description
                    ?
                    `
                    <p class="certification-text">
                        ${description}
                    </p>
                    `
                    :
                    ""
                }


                ${
                    credentialLink
                    ?
                    `
                    <a
                        href="${credentialLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="credential-link"
                    >
                        View Credential
                    </a>
                    `
                    :
                    ""
                }

            </div>

        `;

    });

}

// LISTENERS

function addCertificationListeners(form) {

    const inputs =
        form.querySelectorAll(
            "input, textarea"
        );


    inputs.forEach(function (input) {

        input.addEventListener(
            "input",
            updateCertificationPreview
        );

    });


    const removeButton =
        form.querySelector(
            ".remove-certification-btn"
        );


    if (removeButton) {

        removeButton.addEventListener(
            "click",
            function () {

                form.remove();

                updateCertificationPreview();

            }
        );

    }

}

// ADD CERTIFICATION

addCertificationBtn.addEventListener(
    "click",
    function () {

        const newCertification =
            document.createElement("div");


        newCertification.classList.add(
            "certification-form"
        );


        newCertification.innerHTML = `

            <hr class="education-divider">


            <div class="form-group">

                <label>
                    Certification / Achievement *
                </label>

                <input
                    type="text"
                    class="certificationNameInput"
                    placeholder="React Certification"
                >

            </div>


            <div class="form-group certification-field">

                <label>
                    Organization
                </label>

                <input
                    type="text"
                    class="organizationInput"
                    placeholder="Udemy"
                >

            </div>


            <div class="form-group certification-field">

                <label>
                    Year
                </label>

                <input
                    type="text"
                    class="certificationYearInput"
                    placeholder="2026"
                >

            </div>


            <div class="form-group certification-field">

                <label>
                    Credential Link
                </label>

                <input
                    type="url"
                    class="credentialLinkInput"
                    placeholder="https://example.com/certificate"
                >

            </div>


            <div class="form-group certification-description">

                <label>
                    Description
                </label>

                <textarea
                    class="certificationDescriptionInput"
                    rows="4"
                    placeholder="Describe your certification or achievement..."
                ></textarea>

            </div>


            <button
                type="button"
                class="remove-btn remove-certification-btn">

                Remove Certification

            </button>

        `;


        certificationForms.appendChild(
            newCertification
        );


        addCertificationListeners(
            newCertification
        );

    }
);

// FIRST CERTIFICATION

const firstCertificationForm =
    document.querySelector(
        ".certification-form"
    );


addCertificationListeners(
    firstCertificationForm
);


updateCertificationPreview();


// LANGUAGES

const languageInput =
    document.getElementById("languageInput");

const addLanguageBtn =
    document.getElementById("addLanguageBtn");

const languageTags =
    document.getElementById("languageTags");

const previewLanguages =
    document.getElementById("previewLanguages");


let languages = [];

// LANGUAGE PREVIEW


function updateLanguagesPreview() {

    previewLanguages.innerHTML = "";


    languages.forEach(function (language, index) {

        previewLanguages.innerHTML += `

            <span class="resume-list-item">

                ${language}

            </span>

            ${
                index < languages.length - 1
                ? " • "
                : ""
            }

        `;

    });

}

// ADD LANGUAGE


function addLanguage() {

    const language =
        languageInput.value.trim();


    if (language === "") {

        return;

    }


    if (languages.includes(language)) {

        return;

    }


    languages.push(language);


    languageInput.value = "";


    renderLanguageTags();

    updateLanguagesPreview();

}

// RENDER LANGUAGES

function renderLanguageTags() {

    languageTags.innerHTML = "";


    languages.forEach(function (language, index) {

        languageTags.innerHTML += `

            <div class="skill-tag">

                <span>
                    ${language}
                </span>

                <button
                    type="button"
                    class="remove-language"
                    data-index="${index}">

                    ×

                </button>

            </div>

        `;

    });


    addRemoveLanguageListeners();

}


// REMOVE LANGUAGES

function addRemoveLanguageListeners() {

    const removeButtons =
        document.querySelectorAll(
            ".remove-language"
        );


    removeButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    languages.splice(
                        index,
                        1
                    );


                    renderLanguageTags();

                    updateLanguagesPreview();

                }
            );

        }
    );

}

// LANGUAGE BUTTON

addLanguageBtn.addEventListener(
    "click",
    addLanguage
);


// LANGUAGE ENTER KEY

languageInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addLanguage();

        }

    }
);


// INTERESTS


const interestInput =
    document.getElementById("interestInput");

const addInterestBtn =
    document.getElementById("addInterestBtn");

const interestTags =
    document.getElementById("interestTags");

const previewInterests =
    document.getElementById("previewInterests");


let interests = [];


// INTEREST PREVIEW

function updateInterestsPreview() {

    previewInterests.innerHTML = "";


    interests.forEach(function (interest, index) {

        previewInterests.innerHTML += `

            <span class="resume-list-item">

                ${interest}

            </span>

            ${
                index < interests.length - 1
                ? " • "
                : ""
            }

        `;

    });

}

// ADD INTEREST

function addInterest() {

    const interest =
        interestInput.value.trim();


    if (interest === "") {

        return;

    }


    if (interests.includes(interest)) {

        return;

    }


    interests.push(interest);


    interestInput.value = "";


    renderInterestTags();

    updateInterestsPreview();

}

// RENDER INTERESTS

function renderInterestTags() {

    interestTags.innerHTML = "";


    interests.forEach(function (interest, index) {

        interestTags.innerHTML += `

            <div class="skill-tag">

                <span>
                    ${interest}
                </span>

                <button
                    type="button"
                    class="remove-interest"
                    data-index="${index}">

                    ×

                </button>

            </div>

        `;

    });


    addRemoveInterestListeners();

}

// REMOVE INTERESTS

function addRemoveInterestListeners() {

    const removeButtons =
        document.querySelectorAll(
            ".remove-interest"
        );


    removeButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    interests.splice(
                        index,
                        1
                    );


                    renderInterestTags();

                    updateInterestsPreview();

                }
            );

        }
    );

}

// INTEREST BUTTON

addInterestBtn.addEventListener(
    "click",
    addInterest
);


// INTEREST ENTER KEY

interestInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addInterest();

        }

    }
);


