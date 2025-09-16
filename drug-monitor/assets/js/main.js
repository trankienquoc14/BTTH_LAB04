let url = location.host;//so it works locally and online

$("table").rtResponsiveTables();//for the responsive tables plugin

$("#add_drug").submit(function(event){
    event.preventDefault();
    // Lấy giá trị các trường
    const name = $("#name").val();
    const card = $("input[name='card']").val();
    const pack = $("input[name='pack']").val();
    const perDay = $("input[name='perDay']").val();
    const dosage = $("#dosage").val();

    // Kiểm tra ràng buộc
    if (!name || name.length <= 5) {
        alert("Name must be longer than 5 characters.");
        return;
    }
    const dosageRegex = /^\d{1,2}-morning,\d{1,2}-afternoon,\d{1,2}-night$/;
    if (!dosageRegex.test(dosage)) {
        alert("Dosage must follow format: XX-morning,XX-afternoon,XX-night");
        return;
    }
    if (!card || card <= 1000) {
        alert("Card must be greater than 1000.");
        return;
    }
    if (!pack || pack <= 0) {
        alert("Pack must be greater than 0.");
        return;
    }
    if (!perDay || perDay <= 0 || perDay >= 90) {
        alert("PerDay must be between 1 and 89.");
        return;
    }
    // Nếu hợp lệ, gửi qua AJAX
    var unindexed_array = $(this).serializeArray();
    var data = {};
    $.map(unindexed_array, function(n, i){
        data[n['name']] = n['value'];
    });
    var request = {
        "url" : `http://${url}/api/drugs`,
        "method" : "POST",
        "data" : data
    };
    $.ajax(request)
        .done(function(response){
            alert(name + " added successfully!");
            window.location.href = "/manage";
        })
        .fail(function(xhr, status, error){
            let msg = "Add failed!";
            if(xhr && xhr.responseJSON && xhr.responseJSON.message) {
                msg += "\n" + xhr.responseJSON.message;
            } else if(xhr && xhr.responseText) {
                msg += "\n" + xhr.responseText;
            }
            alert(msg);
        });
});



$("#update_drug").submit(function(event){// on clicking submit
    event.preventDefault();//prevent default submit behaviour

    //var unindexed_array = $("#update_drug");
    var unindexed_array = $(this).serializeArray();//grab data from form
    var data = {}

    $.map(unindexed_array, function(n, i){//assign keys and values from form data
        data[n['name']] = n['value']
    })


    var request = {//use a put API request to use data from above to replace what's on database
        "url" : `http://${url}/api/drugs/${data.id}`,
    "method" : "PUT",
    "data" : data
}

$.ajax(request)
    .done(function(response){
        alert(data.name + " Updated Successfully!");
        window.location.href = "/manage";//redirects to index after alert is closed
    })
    .fail(function(xhr, status, error){
        let msg = "Update failed!";
        if(xhr && xhr.responseJSON && xhr.responseJSON.message) {
            msg += "\n" + xhr.responseJSON.message;
        } else if(xhr && xhr.responseText) {
            msg += "\n" + xhr.responseText;
        }
        alert(msg);
    });

})

if(window.location.pathname == "/manage"){//since items are listed on manage
    $ondelete = $("table tbody td a.delete"); //select the anchor with class delete
    $ondelete.click(function(){//add click event listener
        let id = $(this).attr("data-id") // pick the value from the data-id

        let request = {//save API request in variable
                "url" : `http://${url}/api/drugs/${id}`,
            "method" : "DELETE"
        }

        if(confirm("Do you really want to delete this drug?")){// bring out confirm box
            $.ajax(request).done(function(response){// if confirmed, send API request
                alert("Drug deleted Successfully!");//show an alert that it's done
                location.reload();//reload the page
            })
        }

    })
}

if(window.location.pathname == "/purchase"){
//$("#purchase_table").hide();

$("#drug_days").submit(function(event){//on a submit event on the element with id add_drug
    event.preventDefault();//prevent default submit behaviour
    $("#purchase_table").show();
    days = +$("#days").val();
    alert("Drugs for " + days + " days!");//alert this in the browser
})

    // Xử lý nút Mua cho bảng mới
    $(document).on('click', '.buy-btn', function(){
        const drugId = $(this).data("drugid");
        const card = $(this).data("cards");
        const pack = $(this).data("packs");
        const drugName = $(this).closest('tr').find('td:nth-child(2)').text();
        const numberOfDays = +$('#days').val();
        if(confirm(`Are you sure you want to buy ${card} cards (${pack} packs) of ${drugName} for ${numberOfDays} days?`)){
            $.ajax({
                url: `http://${url}/api/purchase`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({ drugId, card, pack, numberOfDays }),
                success: function(response){
                    alert("Purchase successful!");
                    location.reload();
                },
                error: function(xhr){
                    let msg = "Purchase failed!";
                    if(xhr && xhr.responseJSON && xhr.responseJSON.message) {
                        msg += "\n" + xhr.responseJSON.message;
                    } else if(xhr && xhr.responseText) {
                        msg += "\n" + xhr.responseText;
                    }
                    alert(msg);
                }
            });
        }
    });
}
