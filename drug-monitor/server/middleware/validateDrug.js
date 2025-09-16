// server/middleware/validateDrug.js

module.exports = (req, res, next) => {
    const { name, dosage, card, pack, perDay } = req.body;

    // a. Name has length more than 5
    if (!name || name.length <= 5) {
        return res.status(400).send({ message: "Name must be longer than 5 characters" });
    }

    // b. Dosage format: XX-morning,XX-afternoon,XX-night (X is digit)
    const dosageRegex = /^\d{1,2}-morning,\d{1,2}-afternoon,\d{1,2}-night$/;
    if (!dosageRegex.test(dosage)) {
        return res.status(400).send({ 
            message: "Dosage must follow format: XX-morning,XX-afternoon,XX-night" 
        });
    }

    // c. Card > 1000
    if (!card || card <= 1000) {
        return res.status(400).send({ message: "Card must be greater than 1000" });
    }

    // d. Pack > 0
    if (!pack || pack <= 0) {
        return res.status(400).send({ message: "Pack must be greater than 0" });
    }

    // e. PerDay > 0 and < 90
    if (!perDay || perDay <= 0 || perDay >= 90) {
        return res.status(400).send({ message: "PerDay must be between 1 and 89" });
    }

    next(); // ✅ Nếu dữ liệu hợp lệ thì cho qua
};
