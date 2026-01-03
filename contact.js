// contact subForm function
const messageModal = document.querySelector('.messageModal');
const closeMessageBtn = document.querySelector('.closeMessageModal');

function openMessageModal() {
    messageModal.classList.add('active');
}

function closeMessageModal() {
    messageModal.classList.remove('active');
}

closeMessageBtn.addEventListener('click', closeMessageModal);


const contactForm = document.querySelector(".formContainer");
if(contactForm){
    contactForm.addEventListener("submit", async function(e){
        e.preventDefault();

        const formData = new FormData(contactForm);

        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if(response.ok){
            openMessageModal()
            contactForm.reset();



            setTimeout(closeMessageModal, 3000);
        } else{
            alert("Message not sent, please try again.");
        }
    });
}