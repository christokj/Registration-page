

 function onloadFunction() {
    $(document).ready(function () {
        $.ajax({
            type: "POST",
            url: "api.aspx/dname",
            data: '{}',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (r) {
                var ddl_district = $("[id*=ddlDistrict]");
                ddl_district.empty().append('<option selected="selected" value="0">Please select</option>');
                $.each(r.d, function () {
                    ddl_district.append($("<option></option>").val(this['Value']).html(this['Text']));
                });

            }
        });
        $.ajax({
            type: "POST",
            url: "api.aspx/course_name",
            data: '{}',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (r) {
                var ddl_course = $("[id*=ddlCourse]");
                ddl_course.empty().append('<option selected="selected" value="0">Please select</option>');
                $.each(r.d, function () {
                    ddl_course.append($("<option></option>").val(this['Value']).html(this['Text']));
                });
            }
        });
    });

};




  function saveData() {
      var user1 = {};
      user1.a0 = document.getElementById("stdname").value;
      user1.a1 = document.getElementById("stdgender").value;
      const today = new Date();
      const year = today.getFullYear();
      let month = today.getMonth() + 1;
      let day = today.getDate();

      if (month < 10) {
          month = '0' + month;
      }
      if (day < 10) {
          day = '0' + day;
      }

      const formattedDate = `${year}-${month}-${day}`;

      user1.a2 = document.getElementById("stdmob").value;
      user1.a3 = document.getElementById("stddob").value;
      user1.a4 = document.getElementById("ddlDistrict").value;
      user1.a5 = document.getElementById("ddlCourse").value;
      user1.a6 = formattedDate

      $.ajax({
          type: "POST",
          url: "api.aspx/did",
          data: '{user3: ' + JSON.stringify(user1) + '}',
          contentType: "application/json; charset=utf-8",
          dataType: "json",
          success: ddlSuccess,
          error: function (response) {
              alert(response.responseText);
              console.log(response)
          }
      })

      function ddlSuccess(response) {
          user1.a4 = response.d[0].Value;

          $.ajax({
              type: "POST",
              url: "api.aspx/courseid",
              data: '{user3: ' + JSON.stringify(user1) + '}',
              contentType: "application/json; charset=utf-8",
              dataType: "json",
              success: courseSuccess,
              error: function (response) {
                  alert(response.responseText);
                  console.log(response) 
              }
          })
      }
    

      function courseSuccess(response) {
          user1.a5 = response.d[0].Value

          $.ajax({
              type: "POST",
              url: "api.aspx/Students",
              data: '{user3:' + JSON.stringify(user1) + '}',
              contentType: "application/json; charset=utf-8",
              dataType: "json",

              success: onSuccess,
              error: function (response) {
                  console.log(user1)
                  alert(response.responseText);
              }
          });
      }


      function onSuccess(response) {
          alert("Registration completed " + " " +  document.getElementById("stdname").value);
          document.getElementById("stddob").value = "";
          document.getElementById("stdmob").value = "";
          document.getElementById("ddlDistrict").value = "";
          document.getElementById("stdgender").value = "";
          document.getElementById("stdname").value = "";

      }
      
   }
     

