export function ExtendUser() {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const user = args[0];
      if (user) {
        user.role = "user";
        user.createdAt = Date.now();
      }
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}