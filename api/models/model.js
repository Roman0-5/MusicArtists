/* A class representing your resource. At the moment, its name is Resource. But you
   can (and probalby should) rename it to whatever you are going to use as a Resource.
   At the moment the example resource has only a name. You can delete this property
   if you don't need it.

   Task 1 - Part 1: Replace the Resource class with a new class of your choosing, that
   has at least three properties: one string property, one number property, one boolean
   property, and - optionally - a date property.
   Then, adapt the initialization of the data at the end of this file (Task 2 - Part 2)
   so that you have some instances of your object available that can be served to the client.
 */
class MusicArtist {
    constructor(stageName, age, isActive, debutYear /*, birthday , seenLive, legalName, Albums */) {
        this.name = stageName; // string
        this.age = age; // int
        this.isActive = isActive; // boolean
        this.debutYear = debutYear; // date?
        // this.birthday = birthday; // date, optional
        // this.seenLive = seenLive; // boolean, optional
        // this.legalName = legalName; // string, optional
        // this.albums = Albums; // array of strings, optional
        }
}

/* A model managing a map of resources. The id of the object is used as key in the map. */
class Model {
    static ID = 1;

    constructor() {
        this.resources = new Map();
    }

    add(resource) {
        resource.id = Model.ID++;
        this.resources.set(resource.id, resource);
    }

    get(id) {
        this.checkId(id);
        return this.resources.get(id);
    }

    getAll() {
        return Array.from(this.resources.values());
    }

    checkId(id) {
        if (typeof id !== "number") {
            throw new Error(`Given id must be an number, but is a ${typeof id}`);
        }
    }

    create(resource) {
        this.add(resource);
        return resource;    
    }

    update(id, resource) {
        this.checkId(id);

        const target = this.resources.get(id);
        if (!target) {
            throw new Error(`Resource with ${id} does not exist and cannot be updated.`)
        }

        Object.assign(target, resource);

        return target;
    }

    delete = (id) => {
        this.checkId(id);
        return this.resources.delete(id);
    }
}

const model = new Model();

/* Task 1 - Part 2. Replace these three instances of the example Class Resource with instances
   of your own class */
model.add(new MusicArtist("Steve Lacy", 24, true, 2017));
model.add(new MusicArtist("Kali Uchis", 29, true, 2015));
model.add(new MusicArtist("Yaya Bey", 30, true, 2019));
model.add(new MusicArtist("Ogi", 23, true, 2022));
model.add(new MusicArtist("Frank Ocean", 35, false, 2012));
model.add(new MusicArtist("Tyler, the Creator", 32, true, 2009));
model.add(new MusicArtist("Kendrick Lamar", 36, true, 2011));
model.add(new MusicArtist("d4vd", 18, true, 2021));
model.add(new MusicArtist("Grant Green", 43, false, 1960));
model.add(new MusicArtist("Jenevieve", 25, true, 2020));
//model.add(new MusicArtist("Test Artist to test", 100, true, 2025));
module.exports = model;
