const BASE_URL = 'http://localhost:3000/api/v1/categories';

/**
 * Get all categories with optional name filter
 * @param {string} name - Optional: filter by category name
 * @returns {Promise<Array>} Array of categories
 */
const getAll = async (name = '') => {
  try {
    let url = BASE_URL;
    if (name) {
      url += `?name=${encodeURIComponent(name)}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error in getAll:', error);
    throw error;
  }
};

/**
 * Get category by ID
 * @param {number} id - Category ID
 * @returns {Promise<Object>} Category object
 */
const getById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error in getById(${id}):`, error);
    throw error;
  }
};

/**
 * Get category by slug
 * @param {string} slug - Category slug
 * @returns {Promise<Object>} Category object
 */
const getBySlug = async (slug) => {
  try {
    const response = await fetch(`${BASE_URL}/slug/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error in getBySlug(${slug}):`, error);
    throw error;
  }
};

/**
 * Get all products of a category
 * @param {number} categoryId - Category ID
 * @returns {Promise<Array>} Array of products in the category
 */
const getProductsByCategory = async (categoryId) => {
  try {
    const response = await fetch(`${BASE_URL}/${categoryId}/products`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error in getProductsByCategory(${categoryId}):`, error);
    throw error;
  }
};

/**
 * Create new category
 * @param {Object} categoryData - Object with properties: name, image
 * @returns {Promise<Object>} Created category object
 */
const create = async (categoryData) => {
  try {
    if (!categoryData.name) {
      throw new Error('Category name is required');
    }
    if (!categoryData.image) {
      throw new Error('Category image is required');
    }
    
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: categoryData.name,
        image: categoryData.image
      })
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error in create:', error);
    throw error;
  }
};

/**
 * Update (edit) category
 * @param {number} id - Category ID
 * @param {Object} categoryData - Object with properties to update: name, image
 * @returns {Promise<Object>} Updated category object
 */
const edit = async (id, categoryData) => {
  try {
    if (!id) {
      throw new Error('Category ID is required');
    }
    
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(categoryData)
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error in edit(${id}):`, error);
    throw error;
  }
};

/**
 * Delete (soft delete) category
 * @param {number} id - Category ID
 * @returns {Promise<Object>} Deleted category object (with isDeleted: true)
 */
const deleteCategory = async (id) => {
  try {
    if (!id) {
      throw new Error('Category ID is required');
    }
    
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error in deleteCategory(${id}):`, error);
    throw error;
  }
};

// Export for Node.js (CommonJS)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getAll,
    getById,
    getBySlug,
    getProductsByCategory,
    create,
    edit,
    deleteCategory
  };
}

// Export for ES6 modules
if (typeof exports !== 'undefined') {
  exports.getAll = getAll;
  exports.getById = getById;
  exports.getBySlug = getBySlug;
  exports.getProductsByCategory = getProductsByCategory;
  exports.create = create;
  exports.edit = edit;
  exports.deleteCategory = deleteCategory;
}
