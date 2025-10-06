$(document).ready(function() {
  $('#userForm').on('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(this);

    const user = {
      name: formData.get('name'),
      surname: formData.get('surname'),
      age: formData.get('age')
    };

    console.log(user);
  });
});
