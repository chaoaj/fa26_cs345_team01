
const upgrades = {};

class Upgrades {
  constructor(id, data) {
    this.upgrades = [];
    this.id = id;
    this.name = data.name;
    this.visual = data.visual;
    this.icon = data.icon;

    upgrades[id] = this;
  }
}