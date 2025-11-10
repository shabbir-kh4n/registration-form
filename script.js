$(document).ready(function() {
    // Mobile menu toggle
    $('#menuToggle').on('click', function() {
        $('.nav').toggleClass('active');
        const icon = $(this).find('i');
        icon.toggleClass('fa-bars fa-times');
    });

    // Close menu on nav item click
    $('.nav-item').on('click', function() {
        $('.nav').removeClass('active');
        $('#menuToggle i').removeClass('fa-times').addClass('fa-bars');
    });

    // Form submission
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        $('.input-group').removeClass('invalid');
        $('.error').hide();
        
        let isValid = true;
        
        // Full Name validation
        const fullName = $('#fullName').val().trim();
        if (fullName.length < 3) {
            showError('fullName', 'Name must be at least 3 characters');
            isValid = false;
        }
        
        // Email validation
        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email');
            isValid = false;
        }
        
        // Mobile validation
        const mobile = $('#mobile').val().trim();
        if (mobile.length < 10) {
            showError('mobile', 'Please enter a valid mobile number');
            isValid = false;
        }
        
        // Birth Date validation
        const birthDate = $('#birthDate').val();
        if (!birthDate) {
            showError('birthDate', 'Please select your birth date');
            isValid = false;
        } else {
            const date = new Date(birthDate);
            const today = new Date();
            const age = today.getFullYear() - date.getFullYear();
            if (age < 13) {
                showError('birthDate', 'You must be at least 13 years old');
                isValid = false;
            }
        }
        
        // Gender validation
        const gender = $('#gender').val();
        if (!gender) {
            showError('gender', 'Please select your gender');
            isValid = false;
        }
        
        // Street validation
        const street = $('#street').val().trim();
        if (street.length < 5) {
            showError('street', 'Please enter a valid address');
            isValid = false;
        }
        
        // Weight validation
        const weight = $('#weight').val();
        if (!weight || weight < 30 || weight > 300) {
            showError('weight', 'Please enter a valid weight (30-300 kg)');
            isValid = false;
        }
        
        // Height validation
        const height = $('#height').val();
        if (!height || height < 100 || height > 250) {
            showError('height', 'Please enter a valid height (100-250 cm)');
            isValid = false;
        }
        
        // Fitness Goal validation
        const fitnessGoal = $('#fitnessGoal').val();
        if (!fitnessGoal) {
            showError('fitnessGoal', 'Please select your fitness goal');
            isValid = false;
        }
        
        // Membership Plan validation
        const membershipPlan = $('#membershipPlan').val();
        if (!membershipPlan) {
            showError('membershipPlan', 'Please select a membership plan');
            isValid = false;
        }
        
        // Emergency Contact Name validation
        const emergencyName = $('#emergencyName').val().trim();
        if (emergencyName.length < 3) {
            showError('emergencyName', 'Please enter emergency contact name');
            isValid = false;
        }
        
        // Emergency Contact Phone validation
        const emergencyPhone = $('#emergencyPhone').val().trim();
        if (emergencyPhone.length < 10) {
            showError('emergencyPhone', 'Please enter valid emergency contact phone');
            isValid = false;
        }
        
        // Password validation
        const password = $('#password').val();
        if (password.length < 6) {
            showError('password', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        // Confirm password validation
        const confirmPass = $('#confirmPass').val();
        if (password !== confirmPass) {
            showError('confirmPass', 'Passwords do not match');
            isValid = false;
        }
        
        // Terms agreement validation
        if (!$('#agree').is(':checked')) {
            $('#agree').closest('.checkbox-wrapper').find('.error').text('You must accept the terms').show();
            isValid = false;
        }
        
        if (isValid) {
            const updates = $('#updates').is(':checked') ? 'Yes' : 'No';
            
            $('#formCard').fadeOut(400, function() {
                displayUserInfo({
                    fullName, email, mobile, birthDate, gender,
                    weight, height, fitnessGoal, membershipPlan,
                    street, emergencyName, emergencyPhone, updates
                });
                $('#successCard').addClass('active').fadeIn(400);
                $('html, body').animate({ scrollTop: 0 }, 300);
            });
        }
    });
    
    function showError(fieldId, message) {
        const field = $(`#${fieldId}`);
        const inputGroup = field.closest('.input-group');
        inputGroup.addClass('invalid');
        inputGroup.find('.error').text(message).show();
    }
    
    function displayUserInfo(data) {
        const infoHtml = `
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-user"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Full Name</div>
                    <div class="info-value">${data.fullName}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-envelope"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Email</div>
                    <div class="info-value">${data.email}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-phone"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Phone</div>
                    <div class="info-value">${data.mobile}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-calendar"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Birth Date</div>
                    <div class="info-value">${formatDate(data.birthDate)}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-venus-mars"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Gender</div>
                    <div class="info-value">${data.gender}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-weight"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Weight / Height</div>
                    <div class="info-value">${data.weight} kg / ${data.height} cm</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-heartbeat"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Fitness Goal</div>
                    <div class="info-value">${data.fitnessGoal}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-trophy"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Membership Plan</div>
                    <div class="info-value">${data.membershipPlan}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-map-marker-alt"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Address</div>
                    <div class="info-value">${data.street}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-hospital"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Emergency Contact</div>
                    <div class="info-value">${data.emergencyName} - ${data.emergencyPhone}</div>
                </div>
            </div>
            <div class="info-item">
                <div class="info-item-icon"><i class="fas fa-bell"></i></div>
                <div class="info-item-content">
                    <div class="info-label">Newsletter</div>
                    <div class="info-value">${data.updates}</div>
                </div>
            </div>
        `;
        
        $('#infoDisplay').html(infoHtml);
    }
    
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    $('#resetButton').on('click', function() {
        $('#successCard').removeClass('active').fadeOut(400, function() {
            $('#registrationForm')[0].reset();
            $('.input-group').removeClass('invalid');
            $('.error').hide();
            $('#formCard').fadeIn(400);
            $('html, body').animate({ scrollTop: 0 }, 300);
        });
    });
    
    $('input, select').on('focus', function() {
        $(this).closest('.input-group').removeClass('invalid');
        $(this).closest('.input-group').find('.error').hide();
    });
    
    $('a[href="#"]').on('click', function(e) {
        e.preventDefault();
    });
});
