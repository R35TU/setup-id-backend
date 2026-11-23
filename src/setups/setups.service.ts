import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateSetupDto } from './dto/create-setup.dto';
import { UpdateSetupDto } from './dto/update-setup.dto';
import { Setup } from './entities/setup.entity';

@Injectable()
export class SetupsService {
  private setups: Setup[] = [
    {
      id: 1,
      title: 'RGB Gaming Setup',
      owner: 'Kenzo Putra',
      category: 'Gaming',
      estimatedBudget: 24500000,
      isCompleted: true,
      machine: 'PC Intel i7-13700KF, RTX 4070 Ti, 32GB DDR5',
      monitor: 'Dual Monitor: ROG Swift 360Hz & Xiaomi 27" 2K',
      keyboard: 'Wooting 60HE Hall Effect',
      mouse: 'Logitech G Pro X Superlight 2',
      desk: 'Electric Height Adjustable Standing Desk 160x80',
      other: 'Shure SM7B Mic, Elgato Stream Deck MK.2',
      description: 'Battlestation bertenaga tinggi untuk kompetitif gaming esports dan live streaming.',
      createdAt: new Date('2026-11-20T10:00:00Z')
    },
    {
      id: 2,
      title: 'Cozy Corner',
      owner: 'Sarah Amalia',
      category: 'Cozy',
      estimatedBudget: 9800000,
      isCompleted: true,
      machine: 'MacBook Air M1 Space Gray',
      monitor: 'Xiaomi 24" 100Hz Frameless',
      keyboard: 'NuPhy Air75 Low Profile',
      mouse: 'Logitech Pebble 2',
      desk: 'Kayu Jati Solid 120x60',
      other: 'Warm Sunset Lamp & Desk Mat Wool Felt',
      description: 'Sudut belajar dan journaling dengan aksen kayu alami dan lampu warm white.',
      createdAt: new Date('2026-11-21T14:30:00Z')
    },
    {
      id: 3,
      title: 'Full White Clean',
      owner: 'Dimas Wahyu',
      category: 'Minimalist',
      estimatedBudget: 17500000,
      isCompleted: true,
      machine: 'Mac Mini M2 Pro White Dbrand Skin',
      monitor: 'Dell UltraSharp 27" 4K White Edition',
      keyboard: 'Keychron Q1 White Custom Switches',
      mouse: 'Razer Pro Click Mini White',
      desk: 'IKEA Bekant White Desk 140x80',
      other: 'Grovemade White Leather Pad, BenQ ScreenBar White',
      description: 'Konsep serba putih bersih tanpa kabel berantakan untuk meningkatkan ketenangan kerja.',
      createdAt: new Date('2026-11-19T09:15:00Z')
    },
    {
      id: 4,
      title: 'Study Desk',
      owner: 'Nadia Safitri',
      category: 'Student',
      estimatedBudget: 4500000,
      isCompleted: false,
      machine: 'ASUS Vivobook 14 Ryzen 5',
      monitor: 'Monitor Portable 15.6" IPS',
      keyboard: 'Rexus Daxa M71 Classic',
      mouse: 'Fantech Helios Go Wireless',
      desk: 'Meja Lipat Minimalis',
      other: 'Book Stand & Lampu Belajar LED',
      description: 'Setup meja belajar hemat budget namun fungsional untuk mahasiswa teknik informatika.',
      createdAt: new Date('2026-11-18T16:45:00Z')
    },
    {
      id: 5,
      title: 'Dual Monitor Dev Desk',
      owner: 'Ulung Putra',
      category: 'Programmer',
      estimatedBudget: 21000000,
      isCompleted: true,
      machine: 'MacBook Pro 14" M3 Pro 36GB RAM',
      monitor: 'LG DualUp 28" + LG UltraGear 27" QHD',
      keyboard: 'Keychron K2 V2 Wireless',
      mouse: 'Logitech MX Master 3S Dark Grey',
      desk: 'Oxihome Standing Desk Oak Top',
      other: 'North Bayou Dual Gas Spring Arm Bracket',
      description: 'Stasiun kerja software engineer dengan orientasi layar ganda (horizontal + vertical).',
      createdAt: new Date('2026-11-22T11:20:00Z')
    },
    {
      id: 6,
      title: 'Streaming Nook',
      owner: 'Gery Gaming',
      category: 'Streaming',
      estimatedBudget: 19000000,
      isCompleted: true,
      machine: 'PC Intel i5-13600K & RTX 3070',
      monitor: 'AOC 24G2 144Hz IPS',
      keyboard: 'SteelSeries Apex Pro TKL',
      mouse: 'Razer DeathAdder V3 Pro',
      desk: 'Gaming Desk L-Shape Carbon Fiber',
      other: 'Elgato Wave 3 & Ring Light',
      description: 'Setup pojok kamar dengan peredam suara busa akustik dan pencahayaan studio.',
      createdAt: new Date('2026-11-17T18:00:00Z')
    },
    {
      id: 7,
      title: 'Cozy Programmer Workspace',
      owner: 'Restu Aditya',
      category: 'Programmer',
      estimatedBudget: 16500000,
      isCompleted: true,
      machine: 'Lenovo IdeaPad Gaming 3 (Ryzen 5, RTX 2050, 16GB RAM)',
      monitor: 'Dual Monitor: Skyworth 24" 240Hz & Xiaomi A24i 100Hz',
      keyboard: 'Compact 65% Mechanical Keyboard Gateron Yellow',
      mouse: 'Ajazz AJ159P MC Wireless',
      desk: 'Solid Wood L-Desk 150x60',
      other: 'Oximus P200e Dual Gas-Spring Arm Bracket & Warm Desk Lamp',
      description: 'Konsep setup meja kerja minimalis dengan sentuhan kayu hangat dan pencahayaan warm ambient.',
      createdAt: new Date('2026-11-23T08:00:00Z')
    }
  ];

  create(createSetupDto: CreateSetupDto): Setup {
    const duplicate = this.setups.some(
      (s) =>
        s.title.trim().toLowerCase() === createSetupDto.title.trim().toLowerCase() &&
        s.owner.trim().toLowerCase() === createSetupDto.owner.trim().toLowerCase()
    );

    if (duplicate) {
      throw new ConflictException(
        `Setup dengan judul "${createSetupDto.title}" sudah pernah dibuat oleh pemilik "${createSetupDto.owner}"!`
      );
    }

    const nextId = this.setups.length > 0 ? Math.max(...this.setups.map((s) => s.id)) + 1 : 1;

    const newSetup: Setup = {
      id: nextId,
      ...createSetupDto,
      isCompleted: createSetupDto.isCompleted ?? true,
      createdAt: new Date()
    };

    this.setups.unshift(newSetup);
    return newSetup;
  }

  findAll(): Setup[] {
    return this.setups;
  }

  findOne(id: number): Setup {
    const setup = this.setups.find((s) => s.id === id);
    if (!setup) {
      throw new NotFoundException(`Setup dengan ID ${id} tidak ditemukan.`);
    }
    return setup;
  }

  update(id: number, updateSetupDto: UpdateSetupDto): Setup {
    const index = this.setups.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Setup dengan ID ${id} tidak ditemukan untuk diperbarui.`);
    }

    this.setups[index] = {
      ...this.setups[index],
      ...updateSetupDto
    };

    return this.setups[index];
  }

  remove(id: number): { message: string; deletedSetup: Setup } {
    const index = this.setups.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Setup dengan ID ${id} tidak ditemukan untuk dihapus.`);
    }

    const [deletedSetup] = this.setups.splice(index, 1);
    return {
      message: `Setup dengan ID ${id} berhasil dihapus.`,
      deletedSetup
    };
  }
}
