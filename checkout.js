/* EduSphere checkout: student selections, live totals and a WhatsApp order request.
   Prices are illustrative. This page does not collect payments or store orders. */
"use strict";

const checkoutCatalog = [
    {id: "web-development", title: "Web Development", price: 2499, billing: "once"},
    {id: "data-analytics", title: "Data Analytics", price: 2999, billing: "once"},
    {id: "graphic-design", title: "Graphic Design", price: 1999, billing: "once"},
    {id: "digital-marketing", title: "Digital Marketing", price: 1499, billing: "once"},
    {id: "ui-ux-design", title: "UI/UX Design", price: 2499, billing: "once"},
    {id: "full-stack-development", title: "Full Stack Development", price: 4999, billing: "once"},
    {id: "cyber-security", title: "Cyber Security", price: 2999, billing: "once"},
    {id: "css", title: "CSS", price: 1499, billing: "once"},
    {id: "basic-plan", title: "Basic plan", price: 499, billing: "monthly"},
    {id: "standard-plan", title: "Standard plan", price: 999, billing: "monthly"},
    {id: "premium-plan", title: "Premium plan", price: 1999, billing: "monthly"}
];

function checkoutMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency", currency: "INR", maximumFractionDigits: 0
    }).format(amount);
}

// One row represents one student and one course or plan.
function calculateCheckout(students) {
    if (!Array.isArray(students) || students.length < 1 || students.length > 10) {
        throw new Error("An order must contain between 1 and 10 students.");
    }
    const lines = [];
    let oneTime = 0;
    let monthly = 0;
    let selected = 0;
    students.forEach(function (student) {
        if (!student.itemId) return;
        const item = checkoutCatalog.find(function (entry) { return entry.id === student.itemId; });
        if (!item) throw new Error("Please choose an available course or plan.");
        selected++;
        let line = lines.find(function (entry) { return entry.id === item.id; });
        if (!line) {
            line = {id: item.id, title: item.title, price: item.price, billing: item.billing, quantity: 0, total: 0};
            lines.push(line);
        }
        line.quantity++;
        line.total += item.price;
        if (item.billing === "monthly") monthly += item.price;
        else oneTime += item.price;
    });
    return {lines: lines, students: students.length, selected: selected, oneTime: oneTime, monthly: monthly, total: oneTime + monthly};
}

function checkoutMessage(buyer, students) {
    const order = calculateCheckout(students);
    if (order.selected !== order.students || students.some(function (s) { return s.name.trim().length < 2; })) {
        throw new Error("Complete every student's name and course selection.");
    }
    const text = ["EduSphere — Enrollment order request", "", "Buyer: " + buyer.name.trim(), "Email: " + buyer.email.trim()];
    if (buyer.phone.trim()) text.push("Phone: " + buyer.phone.trim());
    text.push("Students: " + order.students, "", "Student selections:");
    students.forEach(function (student, index) {
        const item = checkoutCatalog.find(function (entry) { return entry.id === student.itemId; });
        text.push((index + 1) + ". " + student.name.trim() + " — " + item.title);
    });
    text.push("", "Order summary:");
    order.lines.forEach(function (line) {
        text.push(line.title + " × " + line.quantity + " = " + checkoutMoney(line.total)
            + (line.billing === "monthly" ? " / month" : " one-time"));
    });
    text.push("", "One-time course fees: " + checkoutMoney(order.oneTime));
    if (order.monthly) text.push("Monthly plans: " + checkoutMoney(order.monthly) + " / month");
    text.push("Estimated total (courses + first month of plans): " + checkoutMoney(order.total));
    if (buyer.notes.trim()) text.push("", "Notes: " + buyer.notes.trim());
    text.push("", "No payment has been made. Please confirm availability and enrollment details.");
    return text.join("\n");
}

function initializeCheckout() {
    const form = document.querySelector("#checkout-form");
    if (!form) return;
    const studentList = document.querySelector("#student-list");
    const template = document.querySelector("#student-template");
    const addButton = document.querySelector("#add-student");
    const feedback = document.querySelector("#checkout-feedback");
    const draftLink = document.querySelector("#order-whatsapp-link");
    const requestedItem = new URLSearchParams(window.location.search).get("item") || "";
    const validRequestedItem = checkoutCatalog.some(function (item) { return item.id === requestedItem; });
    let nextStudentId = 0;

    function studentsFromForm() {
        return Array.from(studentList.querySelectorAll(".student-card")).map(function (card) {
            return {name: card.querySelector(".student-name").value, itemId: card.querySelector(".student-item").value};
        });
    }

    function clearDraft() {
        feedback.hidden = true;
        draftLink.removeAttribute("href");
    }

    function updateSummary() {
        const students = studentsFromForm();
        const order = calculateCheckout(students);
        const summaryItems = document.querySelector("#summary-items");
        const summaryStudents = document.querySelector("#summary-students");
        summaryItems.replaceChildren();
        summaryStudents.replaceChildren();
        document.querySelector("#empty-order").hidden = order.selected > 0;

        order.lines.forEach(function (line) {
            const row = document.createElement("li");
            row.className = "order-line";
            const info = document.createElement("div");
            const name = document.createElement("strong");
            name.textContent = line.title;
            const detail = document.createElement("span");
            detail.textContent = line.quantity + " × " + checkoutMoney(line.price)
                + (line.billing === "monthly" ? " / month" : " one-time");
            info.append(name, detail);
            const price = document.createElement("strong");
            price.textContent = checkoutMoney(line.total);
            row.append(info, price);
            summaryItems.append(row);
        });

        students.forEach(function (student, index) {
            const row = document.createElement("li");
            const name = document.createElement("strong");
            name.textContent = student.name.trim() || "Student " + (index + 1);
            const item = checkoutCatalog.find(function (entry) { return entry.id === student.itemId; });
            const choice = document.createElement("span");
            choice.textContent = item ? item.title : "Course not selected";
            row.append(name, choice);
            summaryStudents.append(row);
        });

        document.querySelector("#student-count").textContent = order.students;
        document.querySelector("#student-word").textContent = order.students === 1 ? "student" : "students";
        document.querySelector("#summary-count").textContent = order.students + (order.students === 1 ? " student" : " students");
        document.querySelector("#one-time-total").textContent = checkoutMoney(order.oneTime);
        document.querySelector("#monthly-total").textContent = checkoutMoney(order.monthly);
        document.querySelector("#monthly-row").hidden = order.monthly === 0;
        document.querySelector("#order-total").textContent = checkoutMoney(order.total);
        document.querySelector("#monthly-explanation").hidden = order.monthly === 0;
        const status = order.selected + " of " + order.students + (order.students === 1 ? " student has" : " students have") + " a selection. Estimated total " + checkoutMoney(order.total) + ".";
        const announcer = document.querySelector("#summary-status");
        if (announcer.textContent !== status) announcer.textContent = status;
        addButton.disabled = order.students >= 10;
        document.querySelector("#student-limit").hidden = order.students < 10;
        studentList.querySelectorAll(".student-card").forEach(function (card, index) {
            card.querySelector("h3").textContent = "Student " + (index + 1);
            const remove = card.querySelector(".remove-student");
            remove.disabled = order.students === 1;
            remove.setAttribute("aria-label", "Remove student " + (index + 1));
        });
    }

    function addStudent(itemId, focusName) {
        if (studentList.children.length >= 10) return;
        nextStudentId++;
        const card = template.content.firstElementChild.cloneNode(true);
        const nameInput = card.querySelector(".student-name");
        const select = card.querySelector(".student-item");
        nameInput.id = "student-name-" + nextStudentId;
        nameInput.name = nameInput.id;
        nameInput.autocomplete = "section-student" + nextStudentId + " name";
        select.id = "student-item-" + nextStudentId;
        select.name = select.id;
        card.querySelector(".name-label").htmlFor = nameInput.id;
        card.querySelector(".item-label").htmlFor = select.id;
        ["once", "monthly"].forEach(function (billing) {
            const group = document.createElement("optgroup");
            group.label = billing === "once" ? "Courses — one-time fee" : "Learning plans — per month";
            checkoutCatalog.filter(function (item) { return item.billing === billing; }).forEach(function (item) {
                const option = document.createElement("option");
                option.value = item.id;
                option.textContent = item.title + " — " + checkoutMoney(item.price) + (billing === "monthly" ? " / month" : "");
                group.append(option);
            });
            select.append(group);
        });
        select.value = itemId;
        card.querySelector(".remove-student").addEventListener("click", function () {
            if (studentList.children.length === 1) return;
            card.remove();
            clearDraft();
            updateSummary();
            addButton.focus();
        });
        studentList.append(card);
        updateSummary();
        if (focusName) nameInput.focus();
    }

    addButton.addEventListener("click", function () {
        const students = studentsFromForm();
        clearDraft();
        addStudent(students[students.length - 1].itemId, true);
    });
    form.addEventListener("input", function (event) {
        if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
        clearDraft();
        updateSummary();
    });
    form.addEventListener("change", function (event) {
        if (event.target.classList.contains("student-item")) document.querySelector("#unknown-selection").hidden = true;
        clearDraft();
        updateSummary();
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        form.querySelectorAll("#buyer-name, .student-name").forEach(function (input) {
            input.setCustomValidity(input.value.trim().length < 2 ? "Please enter a name with at least 2 characters." : "");
        });
        if (!form.reportValidity()) return;
        const students = studentsFromForm();
        const buyer = {
            name: form.elements.namedItem("buyer-name").value,
            email: form.elements.namedItem("buyer-email").value,
            phone: form.elements.namedItem("buyer-phone").value,
            notes: form.elements.namedItem("order-notes").value
        };
        const url = "https://wa.me/918586861324?text=" + encodeURIComponent(checkoutMessage(buyer, students));
        draftLink.href = url;
        feedback.hidden = false;
        window.open(url, "_blank", "noopener,noreferrer");
    });

    if (requestedItem && !validRequestedItem) document.querySelector("#unknown-selection").hidden = false;
    addStudent(validRequestedItem ? requestedItem : "", false);
    document.querySelector("#send-order").disabled = false;
    addButton.disabled = false;
}

if (typeof document !== "undefined") initializeCheckout();
