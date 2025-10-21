const profiles = {
    gestor: { title: 'Questionário - Gestor', subtitle: 'Coordenação / Administração' },
    tecnico: { title: 'Questionário - Técnico', subtitle: 'Técnico de Informática' },
    usuario: { title: 'Questionário - Usuário', subtitle: 'Professor' }
};

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const profile = this.getAttribute('data-profile');
            selectProfile(profile);
        });
    });

    const backButtons = document.querySelectorAll('[data-action="back"]');
    backButtons.forEach(btn => {
        btn.addEventListener('click', backToDashboard);
    });

    const submitButtons = document.querySelectorAll('[data-action="submit"]');
    submitButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const formType = this.getAttribute('data-form');
            submitForm(formType);
        });
    });

    const resetButton = document.querySelector('[data-action="reset"]');
    if (resetButton) {
        resetButton.addEventListener('click', resetForm);
    }

    setupConditionalFields();
});

function submitForm(profile) {
    const form = document.getElementById(profile + 'Form');

    // Validar campos de radio
    const questionBlocks = form.querySelectorAll('.question-block');
    let isValid = true;
    let firstError = null;

    questionBlocks.forEach(block => {
        const radioGroup = block.querySelector('.radio-group');
        const checkboxGroup = block.querySelector('.checkbox-group');
        const textarea = block.querySelector('textarea');

        if (radioGroup) {
            const checkedRadio = radioGroup.querySelector('input[type="radio"]:checked');
            if (!checkedRadio) {
                block.style.border = '2px solid #ff4444';
                isValid = false;
                if (!firstError) firstError = block;
            } else {
                block.style.border = 'none';
            }
        }

        if (checkboxGroup) {
            const checkedBoxes = checkboxGroup.querySelectorAll('input[type="checkbox"]:checked');
            if (checkedBoxes.length === 0) {
                block.style.border = '2px solid #ff4444';
                isValid = false;
                if (!firstError) firstError = block;
            } else {
                block.style.border = 'none';
            }
        }

        if (textarea) {
            if (!textarea.value.trim()) {
                block.style.border = '2px solid #ff4444';
                isValid = false;
                if (!firstError) firstError = block;
            } else {
                block.style.border = 'none';
            }
        }
    });

    if (!isValid) {
        alert('Por favor, responda todas as questões antes de enviar.');
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    const formData = {};

    const radioInputs = form.querySelectorAll('input[type="radio"]:checked');
    radioInputs.forEach(input => {
        formData[input.name] = input.value;
    });

    const checkboxGroups = {};
    const checkboxInputs = form.querySelectorAll('input[type="checkbox"]:checked');
    checkboxInputs.forEach(input => {
        if (!checkboxGroups[input.name]) {
            checkboxGroups[input.name] = [];
        }
        checkboxGroups[input.name].push(input.value);
    });
    Object.assign(formData, checkboxGroups);

    const textInputs = form.querySelectorAll('input[type="text"], textarea');
    textInputs.forEach(input => {
        if (input.value.trim() && !input.classList.contains('hidden')) {
            formData[input.id] = input.value;
        }
    });

    console.log('Respostas enviadas:', formData);

    form.classList.remove('active');
    document.getElementById('successMessage').classList.add('active');
}

function resetForm() {
    document.querySelectorAll('.question-form').forEach(form => {
        form.reset();
        const textFields = form.querySelectorAll('input[type="text"], textarea');
        textFields.forEach(field => {
            field.classList.add('hidden');
            field.value = '';
        });
    });

    document.getElementById('successMessage').classList.remove('active');
    document.getElementById('dashboard').classList.remove('hidden');
    document.getElementById('headerTitle').textContent = 'Sistema de Pesquisa';
    document.getElementById('headerSubtitle').textContent = 'Pesquisa sobre Sistema de Chamados Técnicos';
}

function setupConditionalFields() {
    const conditionalFields = [
        { checkbox: 'g2_outros', field: 'g2_outros_text' },
        { checkbox: 'g4_outro', field: 'g4_outro_text' },
        { checkbox: 'g5_outro', field: 'g5_outro_text' },
        { checkbox: 't2_outro', field: 't2_outro_text' },
        { checkbox: 'u2_outro', field: 'u2_outro_text' },
        { checkbox: 'u6_outro', field: 'u6_outro_text' }
    ];

    conditionalFields.forEach(item => {
        const checkbox = document.getElementById(item.checkbox);
        const field = document.getElementById(item.field);

        if (checkbox && field) {
            checkbox.addEventListener('change', function() {
                if (this.checked) {
                    field.classList.remove('hidden');
                } else {
                    field.classList.add('hidden');
                    field.value = '';
                }
            });
        }
    });
}

function selectProfile(profile) {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('headerTitle').textContent = profiles[profile].title;
    document.getElementById('headerSubtitle').textContent = profiles[profile].subtitle;
    document.getElementById(profile + 'Form').classList.add('active');
}

function backToDashboard() {
    document.querySelectorAll('.question-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById('dashboard').classList.remove('hidden');
    document.getElementById('headerTitle').textContent = 'Sistema de Pesquisa';
    document.getElementById('headerSubtitle').textContent = 'Pesquisa sobre Sistema de Chamados Técnicos';
}