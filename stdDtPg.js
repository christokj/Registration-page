

$(function () {
    $.ajax({
        type: "POST",
        url: "api.aspx/Get_tbl_data",
        data: '{}',
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: OnSuccess,
        failure: function (response) {
            alert(response.responseText);
        },
        error: function (response) {
            alert(response.responseText);
        }
    });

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

        $('#filtBtn').on('click', function () {

            var emp1 = {};
            emp1.a0 = document.getElementById("ddlDistrict").value
            emp1.a1 = document.getElementById("ddlCourse").value


            $.ajax({
                type: "POST",
                url: "api.aspx/Get_ftr_studentdata",
                data: '{emp3:' + JSON.stringify(emp1) + '}',
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: OnSuccess,
                failure: function (response) {
                    alert(response.responseText);
                },
                error: function (response) {
                    alert(response.responseText);
                }
            });

        });

});

function OnSuccess(response) {
    var xmlDoc = $.parseXML(response.d);
    var xml = $(xmlDoc);
    var customers = xml.find("states");
    console.log(customers.length > 0)
    $("#textBox").text(" ");
    var enRow = false;

      //  if (enRow) {
        //    $("#tbl_state tbody").append(`<tr><td class="Std_id" id="std_id"></td><td class="Std_name" id="std_name"></td><td class="Std_gender" id="std_gender"></td><td class="Std_mob" id="std_mob"></td><td class="Std_dob" id="std_dob"></td><td class="Std_did" id="std_did"></td><td class="Std_cid" id="std_cid"></td><td class="Std_status" id="std_status"></td><td><button class="edit-btn">Edit</button></td></tr>`);
        //}
            var row = $("[id*=tbl_state] > tbody tr:last-child").clone(true);
     $("[id*=tbl_state] tr").not(':has(th)').remove();
          //  if (!enRow) {
            //$("#tbl_state tbody tr").empty();
            //}

    if (customers.length > 0) {


    $.each(customers, function () {
        $(".Std_id", row).html($(this).find("s_id").text());
        $(".Std_name", row).html($(this).find("s_name").text());
        $(".Std_gender", row).html($(this).find("s_gender").text() == 0 ? "Male" : "Female");
        if ($(this).find("s_gender").text() == 2) {
            $(".Std_gender", row).html($(this).find("s_gender").text() == 0 ? "Transgender" : " ");
        }
        $(".Std_mob", row).html($(this).find("s_mob").text());
        $(".Std_dob", row).html($(this).find("s_dob").text().slice(0, 10));
        $(".Std_did", row).html($(this).find("district_name").text());
        $(".Std_cid", row).html($(this).find("course_name").text());
        $(".Std_reg_dt", row).html($(this).find("reg_dt").text().slice(0, 10));
        $(".Std_status", row).html($(this).find("status").text());
        $(".Std_review_dt", row).html($(this).find("review_dt").text().slice(0, 10));

        $("[id*=tbl_state]").append(row);
        row = $("[id*=tbl_state] > tbody tr:last-child").clone(true);
    });
    enRow = false;
    } else {
        enRow = true;
     //   $("#tbl_state tbody tr").empty();
        $("#textBox").text("No matching student found.");
    }
}

$(function () {

    $('.edit-btn').on('click', function () {
        /*
    let $td = $(this);
    let originalText = $td.text();
    let dataId = $td.data('id');
    let $input
    originalText === 'Edit' ?  $input = $('<button onclick="saveValues()">Save</button>') : 
     $input = $('<button class="edit-btn" onclick="editValues()">Edit</button>');
    $input.val(originalText);

    $td.html($input);
    */

        let stdData = {};


        stdData.a0 = document.getElementById('std_id').textContent;
        stdData.a1 = document.getElementById('std_name').textContent;
        stdData.a2 = document.getElementById('std_gender').textContent;
        stdData.a3 = document.getElementById('std_mob').textContent;
        stdData.a4 = document.getElementById('std_dob').textContent;
        stdData.a5 = document.getElementById('std_did').textContent;
        stdData.a6 = document.getElementById('std_cid').textContent;
        stdData.a7 = document.getElementById('std_status').textContent;

        document.getElementById('ed_std_id').value = stdData.a0
        document.getElementById('ed_std_name').value = stdData.a1
        document.getElementById('ed_std_gender').value = stdData.a2
        document.getElementById('ed_std_mob').value = stdData.a3
        document.getElementById('ed_std_dob').value = stdData.a4
        document.getElementById('ed_std_did').value = stdData.a5
        document.getElementById('ed_std_cid').value = stdData.a6
        document.getElementById('ed_std_status').value = stdData.a7
        //  document.getElementById('ed_std_name').value = stdData.a1
  
        console.log(stdData.a5)

        $(document).ready(function () {
            $.ajax({
                type: "POST",
                url: "api.aspx/dname",
                data: '{}',
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (r) {
                    var ddl_district = $("[id*=ed_std_did]");
                    ddl_district.empty().append('<option selected="selected" value="0">Select District</option>');
                    $.each(r.d, function () {
                        ddl_district.append($("<option></option>").val(this['Text']).html(this['Text']));
                    });
                    ddl_district.val(stdData.a5);
                }
            });
            $.ajax({
                type: "POST",
                url: "api.aspx/course_name",
                data: '{}',
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                success: function (r) {
                    var ddl_course = $("[id*=ed_std_cid]");
                    ddl_course.empty().append('<option selected="selected" value="0">Please select</option>');
                    $.each(r.d, function () {
                        ddl_course.append($("<option></option>").val(this['Text']).html(this['Text']));
                    });
                    ddl_course.val(stdData.a6);
                }
            });
        });



        /*
    userName.innerHTML = `<input type='text' value='${userName.textContent}'  name="fullname" id="std_name_in" />`
    userGender.innerHTML = `<input value='${userGenderId}' name="gender" id="std_gender_in" />`
    userMob.innerHTML = `<input value='${userMob.textContent}' name="mob" id="std_mob_in" />`
    userDob.innerHTML = `<input value='${userDob.textContent}' name="dob" id="std_dob_in" />`
    userDid.innerHTML = `<input value='${userDid.textContent}' name="did" id="std_did_in" />`
    userCid.innerHTML = `<input value='${userCid.textContent}' name="cid" id="std_cid_in" />`
    userStatus.innerHTML = `<input value='${userStatus.textContent}' name="status" id="std_status_in" />`
    */
});
});



$(function () {
    $('.save_btn').on('click', function () {
        var user1 = {};

        user1.a0 = document.getElementById('ed_std_id').value;
        user1.a1 = document.getElementById('ed_std_name').value;
        user1.a2 = document.getElementById('ed_std_gender').value;
        user1.a3 = document.getElementById('ed_std_mob').value.trim();
        user1.a4 = document.getElementById('ed_std_dob').value;
        user1.a5 = document.getElementById('ed_std_did').value;
        user1.a6 = document.getElementById('ed_std_cid').value;
        user1.a7 = document.getElementById('ed_std_status').value;

        if (user1.a2 == 'Male') {
            user1.a2 = 0;
        } else if (user1.a2 == 'Female') {
            user1.a2 == 1
        } else {
            user1.a2 == 2
        }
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

        user1.a8 = formattedDate

        console.log(user1)

        console.log(JSON.stringify(user1))


        $.ajax({
            type: "POST",
            url: "api.aspx/upStdDt",
            data: '{user3:' + JSON.stringify(user1) + '}',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: onSuccess,
            failure: function (response) {
                alert(response.responseText);
            },
            error: function (response) {
                console.log(user1)
                alert(response.responseText);
            }
        });

        function onSuccess(response) {

            alert("Details updated successfully" + " " + user1.a1);
            /*
            document.getElementById("stddob").value = "";
            document.getElementById("stdmob").value = "";
            document.getElementById("ddlDistrict").value = "";
            document.getElementById("stdgender").value = "";
            document.getElementById("stdname").value = "";

*/
        }
    });
});

$(document).ready(function () {
    const popupOverlay = $('#popupOverlay');

    // Open popup and populate fields
    $(document).on('click', '.edit-btn', function () {
        const row = $(this).closest('tr');
        $('#ed_std_id').val(row.find('.Std_id').text());
        $('#ed_std_name').val(row.find('.Std_name').text());
        $('#ed_std_gender').val(row.find('.Std_gender').text());
        $('#ed_std_mob').val(row.find('.Std_mob').text());
        $('#ed_std_dob').val(row.find('.Std_dob').text());
        $('#ed_std_did').val(row.find('.Std_did').text());
        $('#ed_std_cid').val(row.find('.Std_cid').text());
        $('#ed_std_status').val(row.find('.Std_status').text());

        $('#popupBox').fadeIn(400);
    });

    // Close popup
    $('#closePopup').on('click', function () {
        $('#popupBox').hide(); // Hide popup
    });

    popupOverlay.on('click', function (e) {
        if ($(e.target).is('.popup-overlay')) {
            popupOverlay.fadeOut(200);
        }
    });

    // Save changes and update row
    $('.save_btn').on('click', function () {
        const id = $('#ed_std_id').val();
        const row = $('.Std_id').filter(function () {
            return $(this).text() === id;
        }).closest('tr');

        row.find('.Std_name').text($('#ed_std_name').val());
        row.find('.Std_gender').text($('#ed_std_gender').val());
        row.find('.Std_mob').text($('#ed_std_mob').val());
        row.find('.Std_dob').text($('#ed_std_dob').val());
        row.find('.Std_did').text($('#ed_std_did').val());
        row.find('.Std_cid').text($('#ed_std_cid').val());
        row.find('.Std_status').text($('#ed_std_status').val());

        popupOverlay.fadeOut(200);
    });
});
