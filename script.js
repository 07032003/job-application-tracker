const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");

document.getElementById("submitBtn").addEventListener("click", function () {
    const company = companyInput.value;
    const role = roleInput.value;
    const status = statusInput.value;

    const job = {
        company: company,
        role: role,
        status: status
    };

    console.log(job);
});
