/* ==========================================================================
   Unit Tests - CV Data
   ========================================================================== */

import { describe, it, expect } from 'vitest';
import { projects, filterProjects, getProjectById, getProjectsByCategory, categoryMetadata, type ProjectCategory } from '../../src/data/cv-data';
import { experience, skills, contact } from '../../src/data/cv-data';

describe('CV Data', () => {
  describe('projects', () => {
    it('should have projects loaded', () => {
      expect(projects.length).toBeGreaterThan(0);
    });

    it('should have unique IDs', () => {
      const ids = projects.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have valid categories', () => {
      const validCategories: ProjectCategory[] = ['turismo', 'geoespacial', 'gamificacion', 'sistemas', 'otros'];
      projects.forEach(project => {
        expect(validCategories).toContain(project.category);
      });
    });

    it('should have name and category for each project', () => {
      projects.forEach(project => {
        expect(project.name).toBeTruthy();
        expect(project.category).toBeTruthy();
      });
    });
  });

  describe('filterProjects', () => {
    it('should return all projects when category is "all" and search is empty', () => {
      const result = filterProjects('', 'all');
      expect(result.length).toBe(projects.length);
    });

    it('should filter by category', () => {
      const tourism = filterProjects('', 'turismo');
      tourism.forEach(p => expect(p.category).toBe('turismo'));
    });

    it('should filter by search query', () => {
      const result = filterProjects('fireman', 'all');
      expect(result.length).toBeGreaterThan(0);
      result.forEach(p => {
        const matches = p.name.toLowerCase().includes('fireman') ||
          p.tags?.some(t => t.toLowerCase().includes('fireman')) ||
          p.description?.toLowerCase().includes('fireman');
        expect(matches).toBe(true);
      });
    });

    it('should combine search and category filters', () => {
      const result = filterProjects('turismo', 'turismo');
      result.forEach(p => {
        expect(p.category).toBe('turismo');
        const matches = p.name.toLowerCase().includes('turismo') ||
          p.tags?.some(t => t.toLowerCase().includes('turismo')) ||
          p.description?.toLowerCase().includes('turismo');
        expect(matches).toBe(true);
      });
    });

    it('should return empty array for non-matching search', () => {
      const result = filterProjects('xyznonexistent', 'all');
      expect(result.length).toBe(0);
    });
  });

  describe('getProjectById', () => {
    it('should find existing project', () => {
      const project = getProjectById('ranktt');
      expect(project).toBeDefined();
      expect(project?.name).toBe('RankTT');
    });

    it('should return undefined for non-existent ID', () => {
      const project = getProjectById('nonexistent');
      expect(project).toBeUndefined();
    });
  });

  describe('getProjectsByCategory', () => {
    it('should return all projects for "all"', () => {
      const result = getProjectsByCategory('all');
      expect(result.length).toBe(projects.length);
    });

    it('should return filtered projects for category', () => {
      const result = getProjectsByCategory('geoespacial');
      result.forEach(p => expect(p.category).toBe('geoespacial'));
    });
  });

  describe('categoryMetadata', () => {
    it('should have metadata for all categories', () => {
      const categories: ProjectCategory[] = ['turismo', 'geoespacial', 'gamificacion', 'sistemas', 'otros'];
      categories.forEach(cat => {
        expect(categoryMetadata[cat]).toBeDefined();
        expect(categoryMetadata[cat].label).toBeTruthy();
        expect(categoryMetadata[cat].icon).toBeTruthy();
      });
    });
  });
});

describe('Experience Data', () => {
  it('should have experience entries', () => {
    expect(experience.length).toBeGreaterThan(0);
  });

  it('should have work and education types', () => {
    const work = experience.filter(e => e.type === 'work');
    const education = experience.filter(e => e.type === 'education');
    expect(work.length).toBeGreaterThan(0);
    expect(education.length).toBeGreaterThan(0);
  });
});

describe('Skills Data', () => {
  it('should have skill categories', () => {
    expect(skills.length).toBe(4); // web, data, geo, other
  });

  it('each category should have skills', () => {
    skills.forEach(category => {
      expect(category.skills.length).toBeGreaterThan(0);
      expect(category.id).toBeTruthy();
      expect(category.name).toBeTruthy();
      expect(category.icon).toBeTruthy();
    });
  });
});

describe('Contact Data', () => {
  it('should have valid contact info', () => {
    expect(contact.email).toBe('sistemas@santana.ec');
    expect(contact.location).toBe('Ambato, Ecuador');
    expect(contact.website).toBe('https://jaime.santana.ec/');
  });
});