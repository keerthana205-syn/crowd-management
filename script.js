class Zone {
    constructor(name, capacity, people) {
        this.name = name;
        this.capacity = capacity;
        this.people = people;
    }

    density() {
        return this.people / this.capacity;
    }

    status() {
        const d = this.density();
        if (d >= 0.9) return "CRITICAL";
        else if (d >= 0.6) return "WARNING";
        else return "SAFE";
    }
}

let zones = [];

function addZone() {
    const name = document.getElementById("name").value;
    const capacity = document.getElementById("capacity").value;
    const people = document.getElementById("people").value;

    if (!name || capacity <= 0 || people < 0) {
        alert("Enter valid data!");
        return;
    }

    zones.push(new Zone(name, Number(capacity), Number(people)));
    alert("Zone added!");

    document.getElementById("name").value = "";
    document.getElementById("capacity").value = "";
    document.getElementById("people").value = "";
}

function drawZones() {
    if (zones.length === 0) {
        alert("Add some zones first!");
        return;
    }

    const canvas = document.getElementById("zoneCanvas");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const zoneWidth = canvas.width / zones.length;

    zones.forEach((z, i) => {
        let color = "green";
        if (z.status() === "WARNING") color = "orange";
        if (z.status() === "CRITICAL") color = "red";

        const x = i * zoneWidth + 10;
        const y = 50;
        const w = zoneWidth - 20;
        const h = canvas.height - 100;

        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);

        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.fillText(z.name, x + w / 2, y - 10);
        ctx.fillText(
            `${z.people}/${z.capacity} (${z.status()})`,
            x + w / 2,
            y + h + 20
        );
    });
}