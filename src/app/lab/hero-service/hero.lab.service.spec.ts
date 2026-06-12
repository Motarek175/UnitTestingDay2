import { of } from 'rxjs';
import { HeroServiceForLab } from './hero.lab.service';
import { Ihero } from '../../models/ihero';

describe("hero service (http) testing:", () => {
  let service: HeroServiceForLab;
  let mockHttpClient: any;

  beforeEach(() => {
    mockHttpClient = {
      get: jasmine.createSpy('get'),
      put: jasmine.createSpy('put')
    };
    service = new HeroServiceForLab(mockHttpClient);
  });

  it("getHeroes function: send request and receive response successfully", () => {
    const dummyHeroes: Ihero[] = [
      { id: 1, name: 'SpiderMan', strength: 50 },
      { id: 2, name: 'IronMan', strength: 90 }
    ];
    mockHttpClient.get.and.returnValue(of(dummyHeroes));
    service.getHeroes().subscribe(heroes => {
      expect(heroes.length).toBe(2);
      expect(heroes).toEqual(dummyHeroes);
    });
    expect(mockHttpClient.get).toHaveBeenCalledWith('http://localhost:3000/heroes');
  });
  it("updateHero function: send request and receive response successfully", () => {
    const heroToUpdate: Ihero = { id: 1, name: 'SuperMan', strength: 100 };
    mockHttpClient.put.and.returnValue(of({ success: true }));
    service.updateHero(heroToUpdate).subscribe(response => {
      expect(response).toBeTruthy();
    });
    expect(mockHttpClient.put).toHaveBeenCalledWith(
      'http://localhost:3000/heroes',
      heroToUpdate,
      jasmine.any(Object)
    );
  });
});