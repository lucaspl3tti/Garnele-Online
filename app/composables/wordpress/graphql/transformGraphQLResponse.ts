export default function transformGraphQLResponse(data: any): any {
  if (Array.isArray(data)) {
    return data.map(transformGraphQLResponse);
  } else if (data && typeof data === 'object') {
    const transformedObject: any = {};

    for (const [key, value] of Object.entries(data)) {
      if (key === 'posts' && value && typeof value === 'object') {
        if ('pageInfo' in value) {
          transformedObject.pageInfo = transformGraphQLResponse(value.pageInfo);
        }

        if ('nodes' in value) {
          transformedObject.posts = transformGraphQLResponse(value.nodes);
        }
      } else if (key === 'nodes' && Array.isArray(value)) {
        return transformGraphQLResponse(value);
      } else if (key === 'node' && value && typeof value === 'object') {
        Object.assign(transformedObject, transformGraphQLResponse(value));
      } else {
        transformedObject[key] = transformGraphQLResponse(value);
      }
    }

    return transformedObject;
  }

  return data;
}
