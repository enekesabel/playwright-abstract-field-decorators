const decorators = { mark: (_value: unknown, _context: unknown) => {} };

export abstract class Base {
  abstract readonly path: string;

  @decorators.mark
  get title() {
    return 'hello';
  }
}

export class Home extends Base {
  readonly path = '/';
}
