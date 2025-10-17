import { JsonObject } from './BulbiTable';

export const filterData = (data: JsonObject[], keptPaths: String[]): JsonObject[] => {
  if (keptPaths.length === 0) {
    return data;
  }

  const filterObject = (obj: JsonObject, paths: String[]): JsonObject => {
    const newObj: JsonObject = {};
    paths.forEach((path) => {
      const keys = path.split('.');
      let currentObj = obj;
      let newCurrentObj = newObj;
      let currentPath = '';

      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        currentPath = currentPath ? `${currentPath}.${key}` : key;

        if (currentObj && typeof currentObj === 'object' && key in currentObj) {
          if (i === keys.length - 1) {
            newCurrentObj[key] = currentObj[key];
          } else {
            if (!newCurrentObj[key]) {
              newCurrentObj[key] = {};
            }
            newCurrentObj = newCurrentObj[key];
            currentObj = currentObj[key];
          }
        } else {
          break;
        }
      }
    });
    return newObj;
  };

  return data.map((item) => filterObject(item, keptPaths));
};